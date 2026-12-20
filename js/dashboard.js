
document.addEventListener("DOMContentLoaded", () => {

    const dashboardData = {
        totalEquipment: 120,
        availableEquipment: 85,
        borrowedEquipment: 25,
        pendingRequests: 10
    };

    document.getElementById("totalEquipment").textContent =
        dashboardData.totalEquipment;

    document.getElementById("availableEquipment").textContent =
        dashboardData.availableEquipment;

    document.getElementById("borrowedEquipment").textContent =
        dashboardData.borrowedEquipment;

    document.getElementById("pendingRequests").textContent =
        dashboardData.pendingRequests;

});
