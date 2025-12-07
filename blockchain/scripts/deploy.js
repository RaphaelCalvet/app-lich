const hre = require("hardhat");

async function main() {
    console.log("Iniciando o deploy do contrato LichDAO...");

    const LichDAO = await hre.ethers.getContractFactory("LichDAO");
    const lichDAO = await LichDAO.deploy();
    await lichDAO.waitForDeployment();
    const address = await lichDAO.getAddress();

    console.log(`LichDAO implantado com sucesso no endereço: ${address}`);
}

main().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});