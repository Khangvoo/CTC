function toggleSidebar() {
    const sidebar = document.getElementById("sidebar");
    sidebar.classList.toggle("show"); // Bật/tắt hiển thị sidebar
}

function toggleDropdown() {
    const dropdownMenu = document.getElementById("dropdownMenu");
    dropdownMenu.classList.toggle("show"); // Bật/tắt menu dropdown
}

// function askUserName() {
//     const userName = prompt("Vui lòng nhập tên của bạn:");
//     if (userName) {
//         document.getElementById("user-name").innerText = userName; // Hiển thị tên bên cạnh avatar
//     }
// }
