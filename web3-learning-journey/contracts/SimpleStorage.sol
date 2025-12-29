// SPDX-License-Identifier: MIT
pragma solidity ^0.8.19;

/**
 * @title SimpleStorage
 * @dev 基础存储合约 - CryptoZombies学习后的第一个练习
 * @author gogofinee
 */
contract SimpleStorage {
    uint256 private storedData;
    
    event DataStored(uint256 indexed newValue, address indexed caller);
    event DataRead(uint256 value, address indexed caller);
    
    /**
     * @dev 存储数据
     * @param _data 要存储的数值
     */
    function set(uint256 _data) public {
        storedData = _data;
        emit DataStored(_data, msg.sender);
    }
    
    /**
     * @dev 读取数据
     * @return 存储的数值
     */
    function get() public view returns (uint256) {
        emit DataRead(storedData, msg.sender);
        return storedData;
    }
    
    /**
     * @dev 获取合约地址
     * @return 合约地址
     */
    function getContractAddress() public view returns (address) {
        return address(this);
    }
}
