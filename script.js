// 辅助函数：格式化字段名称（首字母大写，如 username → Username）
function formatFieldName(input) {
    return input.id.charAt(0).toUpperCase() + input.id.slice(1);
}

// 显示错误：给输入框加红色边框 + 显示错误文字
function showError(input, message) {
    const formItem = input.parentElement;
    formItem.className = "form-item error";
    const small = formItem.querySelector("small");
    small.innerText = message;
}

// 显示成功：给输入框加绿色边框
function showSuccess(input) {
    const formItem = input.parentElement;
    formItem.className = "form-item success";
}

// 检查“必填项”：遍历输入框，若为空则提示错误
function checkRequired(inputArray) {
    let isValid = true;
    inputArray.forEach(input => {
        if (input.value.trim() === "") {
            showError(input, `${formatFieldName(input)} is required`);
            isValid = false;
        } else {
            showSuccess(input);
        }
    });
    return isValid;
}

// 检查“长度范围”：通用函数，验证输入长度是否在 [min, max] 之间
function checkLength(input, min, max) {
    if (input.value.length < min) {
        showError(input, `${formatFieldName(input)} must be at least ${min} characters`);
        return false;
    } else if (input.value.length > max) {
        showError(input, `${formatFieldName(input)} must be less than ${max} characters`);
        return false;
    } else {
        showSuccess(input);
        return true;
    }
}

// 检查“邮箱格式”：用正则表达式验证邮箱合法性
function checkEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailRegex.test(email.value.trim())) {
        showSuccess(email);
        return true;
    } else {
        showError(email, "Email is not valid");
        return false;
    }
}

// 检查“两次密码是否一致”
function checkPasswordsMatch(input1, input2) {
    if (input1.value !== input2.value) {
        showError(input2, "Passwords do not match");
        return false;
    }
    return true;
}

// 获取表单和所有输入框元素
const form = document.getElementById("registration-form");
const username = document.getElementById("username");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirmPassword");

// 表单“提交”事件：触发所有验证逻辑
form.addEventListener("submit", function(e) {
    e.preventDefault(); // 阻止表单默认提交（避免页面刷新）

    // 步骤1：检查“必填项”是否都有输入
    const isRequiredValid = checkRequired([username, email, password, confirmPassword]);
    let isFormValid = isRequiredValid;

    // 步骤2：若必填项都有效，继续检查“长度、邮箱、密码匹配”
    if (isRequiredValid) {
        const isUsernameValid = checkLength(username, 3, 15);
        const isEmailValid = checkEmail(email);
        const isPasswordValid = checkLength(password, 6, 25);
        const isPasswordsMatch = checkPasswordsMatch(password, confirmPassword);

        isFormValid = isUsernameValid && isEmailValid && isPasswordValid && isPasswordsMatch;
    }

    // 步骤3：若所有验证通过，提示“注册成功”并重置表单
    if (isFormValid) {
        alert("Registration successful!");
        form.reset(); // 重置表单输入
        document.querySelectorAll(".form-item").forEach(group => {
            group.className = "form-item"; // 重置输入框样式
        });
    }
});