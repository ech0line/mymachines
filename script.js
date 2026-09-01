const exploreButton = document.getElementById("exploreBtn");

exploreButton.addEventListener("click", () => {
    document.getElementById("machines").scrollIntoView({
        behavior: "smooth"
    });
});
const machineCards = document.querySelectorAll(".machine-card");

machineCards.forEach(card => {

    card.addEventListener("click", () => {

        card.classList.toggle("selected");

    });

});
const machines = [
    {
        name: "Gaming PC",
        cpu: "Ryzen 5 7500f",
        gpu: "RX 7800XT",
        ram: "32 GB ddr5",
        storage: "1 TB SSD",
         os: "Windows 11",


    },

    {
        name: "Laptop",
        cpu: "Intel core ultra 125h",
        gpu: "N/A",
        ram: "16 GB",
        storage: "236 GB SSD",
         os: "Windows 11",

        
    }
];
const machineGrid = document.getElementById("machine-grid");


machines.forEach(machine => {

    const card = document.createElement("article");

    card.classList.add("machine-card");

    card.innerHTML = `
    <div class="machine-info">

        <h3>${machine.name}</h3>

        <div class="components">

            <div class="component">
                <span>CPU</span>
                <strong>${machine.cpu}</strong>
            </div>

            <div class="component">
                <span>GPU</span>
                <strong>${machine.gpu}</strong>
            </div>

            <div class="component">
                <span>RAM</span>
                <strong>${machine.ram}</strong>
            </div>

            <div class="component">
                <span>Storage</span>
                <strong>${machine.storage}</strong>
            </div>

            <div class="component">
                <span>Operating System</span>
                <strong>${machine.os}</strong>
            </div>

        </div>

    </div>
`;

    machineGrid.appendChild(card);
});