const hre = require("hardhat");

async function main() {
  console.log("🚀 开始部署合约到网络:", hre.network.name);
  
  // 部署 SimpleStorage 合约
  const SimpleStorage = await hre.ethers.getContractFactory("SimpleStorage");
  const simpleStorage = await SimpleStorage.deploy();
  
  await simpleStorage.waitForDeployment();
  const simpleStorageAddress = await simpleStorage.getAddress();
  
  console.log("✅ SimpleStorage 部署成功:", simpleStorageAddress);
  
  // 部署 LearningToken 合约
  const LearningToken = await hre.ethers.getContractFactory("LearningToken");
  const learningToken = await LearningToken.deploy();
  
  await learningToken.waitForDeployment();
  const learningTokenAddress = await learningToken.getAddress();
  
  console.log("✅ LearningToken 部署成功:", learningTokenAddress);
  
  // 测试 SimpleStorage
  console.log("\n🧪 测试 SimpleStorage 合约...");
  const testValue = 42;
  await simpleStorage.set(testValue);
  const storedValue = await simpleStorage.get();
  console.log("📝 存储的值:", storedValue.toString());
  
  // 测试 LearningToken
  console.log("\n🧪 测试 LearningToken 合约...");
  const [owner] = await hre.ethers.getSigners();
  const totalSupply = await learningToken.totalSupply();
  console.log("💰 总供应量:", hre.ethers.formatEther(totalSupply));
  
  const ownerBalance = await learningToken.balanceOf(owner.address);
  console.log("👤 所有者余额:", hre.ethers.formatEther(ownerBalance));
  
  // 奖励学习积分
  const rewardPoints = 100;
  await learningToken.rewardLearning(owner.address, 1, rewardPoints);
  
  const [points, tokenBalance, completed] = await learningToken.getLearningStats(owner.address);
  console.log("📊 学习统计:");
  console.log("   积分:", points.toString());
  console.log("   代币余额:", hre.ethers.formatEther(tokenBalance));
  console.log("   完成模块:", completed);
  
  console.log("\n🎉 部署和测试完成!");
  
  // 保存部署信息
  const deploymentInfo = {
    network: hre.network.name,
    deployer: owner.address,
    contracts: {
      SimpleStorage: {
        address: simpleStorageAddress,
        transactionHash: simpleStorage.deploymentTransaction().hash
      },
      LearningToken: {
        address: learningTokenAddress,
        transactionHash: learningToken.deploymentTransaction().hash
      }
    },
    deployedAt: new Date().toISOString()
  };
  
  // 保存到文件
  const fs = require("fs");
  const deploymentFile = `deployments/${hre.network.name}.json`;
  
  // 确保目录存在
  if (!fs.existsSync("deployments")) {
    fs.mkdirSync("deployments");
  }
  
  fs.writeFileSync(deploymentFile, JSON.stringify(deploymentInfo, null, 2));
  console.log("📄 部署信息已保存到:", deploymentFile);
}

// 错误处理
main()
  .then(() => process.exit(0))
  .catch((error) => {
    console.error("❌ 部署失败:", error);
    process.exit(1);
  });
