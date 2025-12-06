// SPDX-License-Identifier: MIT
pragma solidity ^0.8.27;

import {FHE, euint32, externalEuint32} from "@fhevm/solidity/lib/FHE.sol";
import {ZamaEthereumConfig} from "@fhevm/solidity/config/ZamaConfig.sol";

/// @title FitProof - Privacy-First Fitness Check-in DApp
/// @notice Users submit encrypted workout values, on-chain accumulation of total scores, only total scores are public without revealing workout details
contract FitProofTracker is ZamaEthereumConfig {
    // Workout type enumeration
    enum WorkoutType {
        Pushups,    // Push-ups
        Running,    // Running
        Cycling,    // Cycling
        Weights     // Strength Training
    }

    // Workout record structure
    struct WorkoutRecord {
        euint32 encWorkoutValue;  // Encrypted workout value
        uint64 timestamp;         // Submission timestamp
        WorkoutType workoutType;  // Workout type (public field)
    }

    // User total score structure
    struct UserScore {
        euint32 encTotalScore;    // Encrypted total score
        uint32 recordCount;       // Record count (public)
        uint64 lastUpdateTime;    // Last update time
    }

    // Configuration constants
    uint64 public constant MIN_SUBMIT_INTERVAL = 1 hours;  // Minimum submission interval
    uint32 public constant MAX_RECORDS_PER_USER = 365;      // Maximum records per user (one year)
    uint32 public constant MAX_WORKOUT_VALUE = 10000;       // Maximum workout value per submission

    // Storage
    mapping(address => WorkoutRecord[]) private _userRecords;
    mapping(address => UserScore) private _userScores;
    mapping(address => uint256) private _userAchievements;  // User's claimed achievement level
    
    // Total scores by workout type (encrypted storage)
    mapping(address => mapping(WorkoutType => euint32)) private _typeScores;

    // Achievement threshold configuration (public)
    uint256[] public achievementThresholds;

    // Events
    event WorkoutSubmitted(address indexed user, uint64 timestamp, uint32 recordCount);
    event AchievementUnlocked(address indexed user, uint256 level, uint256 timestamp);

    /// @notice Constructor, initializes achievement thresholds
    constructor() {
        achievementThresholds.push(100);   // Level 0: 100 points
        achievementThresholds.push(500);   // Level 1: 500 points
        achievementThresholds.push(1000);  // Level 2: 1000 points
        achievementThresholds.push(5000);  // Level 3: 5000 points
    }

    /// @notice Submit workout value
    /// @param encWorkoutValue Encrypted workout value (external format)
    /// @param inputProof Input verification proof
    /// @param workoutType Workout type (0=Push-ups, 1=Running, 2=Cycling, 3=Strength Training)
    function submitWorkout(
        externalEuint32 encWorkoutValue,
        bytes calldata inputProof,
        WorkoutType workoutType
    ) external {
        // 1. Verify input and convert to internal format
        euint32 encryptedValue = FHE.fromExternal(encWorkoutValue, inputProof);

        // 2. Anti-cheat checks
        UserScore storage score = _userScores[msg.sender];
        
        // Check submission interval
        require(
            block.timestamp >= score.lastUpdateTime + MIN_SUBMIT_INTERVAL,
            "FitProof: Submit too frequent"
        );
        
        // Check record count limit
        require(
            score.recordCount < MAX_RECORDS_PER_USER,
            "FitProof: Too many records"
        );

        // 3. Store encrypted record
        _userRecords[msg.sender].push(WorkoutRecord({
            encWorkoutValue: encryptedValue,
            timestamp: uint64(block.timestamp),
            workoutType: workoutType
        }));

        // 4. Accumulate total score (homomorphic addition)
        if (score.recordCount == 0) {
            // First submission: assign directly
            score.encTotalScore = encryptedValue;
        } else {
            // Subsequent submissions: accumulate
            score.encTotalScore = FHE.add(score.encTotalScore, encryptedValue);
        }

        // 5. Accumulate total score for this type
        euint32 currentTypeScore = _typeScores[msg.sender][workoutType];
        if (score.recordCount == 0) {
            // First submission of this type: assign directly
            _typeScores[msg.sender][workoutType] = encryptedValue;
        } else {
            // Subsequent submissions: accumulate
            _typeScores[msg.sender][workoutType] = FHE.add(currentTypeScore, encryptedValue);
        }

        // 6. Update public fields
        score.recordCount++;
        score.lastUpdateTime = uint64(block.timestamp);

        // 7. ⚠️ Critical: ACL authorization
        // Authorize contract to use this value
        FHE.allowThis(score.encTotalScore);
        // Authorize user to decrypt total score
        FHE.allow(score.encTotalScore, msg.sender);
        
        // Authorize total score for this type
        FHE.allowThis(_typeScores[msg.sender][workoutType]);
        FHE.allow(_typeScores[msg.sender][workoutType], msg.sender);

        emit WorkoutSubmitted(msg.sender, uint64(block.timestamp), score.recordCount);
    }

    /// @notice Get user's total score (returns encrypted value)
    /// @param user User address
    /// @return encTotalScore Encrypted total score
    /// @return recordCount Record count
    function getTotalScore(address user)
        external
        view
        returns (euint32 encTotalScore, uint32 recordCount)
    {
        UserScore storage score = _userScores[user];
        return (score.encTotalScore, score.recordCount);
    }

    /// @notice Get user statistics (public fields)
    /// @param user User address
    /// @return recordCount Record count
    /// @return lastUpdateTime Last update time
    /// @return currentAchievementLevel Current achievement level
    function getUserStats(address user)
        external
        view
        returns (
            uint32 recordCount,
            uint64 lastUpdateTime,
            uint256 currentAchievementLevel
        )
    {
        UserScore storage score = _userScores[user];
        return (
            score.recordCount,
            score.lastUpdateTime,
            _userAchievements[user]
        );
    }

    /// @notice Get user record timestamps and type list (does not return encrypted values)
    /// @param user User address
    /// @return timestamps Timestamp array
    /// @return workoutTypes Workout type array
    /// @return recordCount Record count
    function getUserRecords(address user)
        external
        view
        returns (uint64[] memory timestamps, WorkoutType[] memory workoutTypes, uint32 recordCount)
    {
        WorkoutRecord[] storage records = _userRecords[user];
        uint256 length = records.length;

        timestamps = new uint64[](length);
        workoutTypes = new WorkoutType[](length);
        for (uint256 i = 0; i < length; i++) {
            timestamps[i] = records[i].timestamp;
            workoutTypes[i] = records[i].workoutType;
        }

        return (timestamps, workoutTypes, uint32(length));
    }

    /// @notice Claim achievement NFT (frontend has decrypted and verified eligibility)
    /// @param level Achievement level
    /// @return success Whether successful
    function claimAchievement(uint256 level) external returns (bool success) {
        require(level < achievementThresholds.length, "FitProof: Invalid level");
        require(
            _userAchievements[msg.sender] < level,
            "FitProof: Already claimed this level or higher"
        );

        // Update user achievement level
        _userAchievements[msg.sender] = level;

        emit AchievementUnlocked(msg.sender, level, block.timestamp);

        return true;
    }

    /// @notice Get achievement threshold list
    /// @return thresholds Threshold array
    function getAchievementThresholds()
        external
        view
        returns (uint256[] memory thresholds)
    {
        return achievementThresholds;
    }

    /// @notice Get user's current achievement level
    /// @param user User address
    /// @return level Achievement level
    function getUserAchievementLevel(address user)
        external
        view
        returns (uint256 level)
    {
        return _userAchievements[user];
    }

    /// @notice Get total score for specified workout type (encrypted value)
    /// @param user User address
    /// @param workoutType Workout type (0=Push-ups, 1=Running, 2=Cycling, 3=Strength Training)
    /// @return encTypeScore Encrypted total score for this type
    function getTypeScore(address user, WorkoutType workoutType)
        external
        view
        returns (euint32 encTypeScore)
    {
        return _typeScores[user][workoutType];
    }
}

