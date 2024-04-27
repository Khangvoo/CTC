//Đoạn mã này đảm bảo rằng đoạn mã JavaScript sẽ được thực thi khi 
//toàn bộ nội dung của trang web đã được tải hoàn toàn.
document.addEventListener("DOMContentLoaded", function () {
    const loginForm = document.querySelector('#login-form');
    const errorMessage = document.querySelector('#error-message');
    //const loginForm, logoutLink, và errorMessage là các biến được gán giá trị từ các phần tử
    //HTML trên trang, như form đăng nhập, liên kết đăng xuất và phần tử hiển thị thông báo lỗi.


    //Hàm auth.onAuthStateChanged được gọi mỗi khi trạng thái xác thực của người dùng thay đổi.
    // Nó kiểm tra nếu người dùng đã đăng nhập, thì thông báo "User logged in" được in ra 
    //và hiển thị thông tin người dùng trong console. Ngược lại, nếu người dùng đã đăng xuất, 
    //thông báo "User logged out" được in ra.
    auth.onAuthStateChanged(user => {
        if (user) {
            console.log("User logged in");
            console.log(user);
            const uid = user.uid;
            console.log(uid);
        }
        else {
            console.log("User logged out");

        }
    })


    //Sự kiện "submit" của form đăng nhập được gắn với một hàm callback. 
    //Khi form được gửi đi, hàm này ngăn chặn hành vi mặc định, lấy giá trị email và 
    //password từ form, thực hiện đăng nhập sử dụng Firebase Authentication. 
    //Nếu đăng nhập thành công, form sẽ được reset, hiển thị một thông báo thành công và
    // chuyển hướng đến một trang khác. Nếu không, một thông báo lỗi sẽ được hiển thị.

    //Hàm callback trong đoạn mã xử lý việc đăng nhập khi người dùng gửi form. 
    //Nó được gọi mỗi khi form được gửi đi ("submit"), và xử lý việc đăng nhập người dùng 
    //vào hệ thống.
    loginForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const email = loginForm.elements['email'].value;
        const password = loginForm.elements['password'].value;

        auth.signInWithEmailAndPassword(email, password)
            .then(() => {
                loginForm.reset();
                console.log(email);
                alert('Login successful')
                
                

            })
            .catch((error) => {
                const errorMessageText = error.message;
                errorMessage.textContent = errorMessageText;
                console.error(errorMessageText)
            })
    })
});


document.getElementById("signup").addEventListener("click", function () {
    window.location.href = "";
});