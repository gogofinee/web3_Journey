// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

import "@openzeppelin/contracts/token/ERC20/ERC20.sol";
import "@openzeppelin/contracts/access/Ownable.sol";

/**
 * @title LearningToken
 * @dev 学习激励代币 - 用于Web3学习进度跟踪
 * @author gogofinee
 */
contract LearningToken is ERC20, Ownable {
    uint256 public constant TOTAL_SUPPLY = 1000000 * 10**18; // 1M tokens
    
    mapping(address => bool) public hasCompletedModule;
    mapping(address => uint256) public learningPoints;
    
    event ModuleCompleted(address indexed learner, uint256 moduleId);
    event PointsAwarded(address indexed learner, uint256 points);
    
    constructor() ERC20("Learning Token", "LEARN") {
        _mint(msg.sender, TOTAL_SUPPLY);
    }
    
    /**
     * @dev 完成学习模块奖励
     * @param learner 学习者地址
     * @param moduleId 模块ID
     * @param points 奖励积分
     */
    function rewardLearning(address learner, uint256 moduleId, uint256 points) 
        public 
        onlyOwner 
    {
        require(!hasCompletedModule[learner], "Module already completed");
        
        hasCompletedModule[learner] = true;
        learningPoints[learner] += points;
        
        _mint(learner, points * 10**18);
        
        emit ModuleCompleted(learner, moduleId);
        emit PointsAwarded(learner, points);
    }
    
    /**
     * @dev 获取学习统计
     * @param learner 学习者地址
     * @return (积分, 代币余额, 是否完成模块)
     */
    function getLearningStats(address learner) 
        public 
        view 
        returns (uint256, uint256, bool) 
    {
        return (
            learningPoints[learner],
            balanceOf(learner),
            hasCompletedModule[learner]
        );
    }
}
