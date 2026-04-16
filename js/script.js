// 这是一个简单的密码生成器应用，会生成随机密码，可用于提高账户安全性。
// 我已尽量将代码写得简单，请勿介意变量命名。
// 这个想法来源于观看 Traversy Media 的最新视频。

// 每次刷新时清除控制台输出
console.clear();

// 范围滑块样式属性
// fill : 拖动滑块时显示的前景颜色
// background : 滑块的默认背景颜色
const sliderProps = {
	fill: "#0B1EDF",
	background: "#e6e9ec",
};

// 选择范围滑块容器，用于控制密码的长度属性
const slider = document.querySelector(".range__slider");

// 显示滑块当前值的文本
const sliderValue = document.querySelector(".length__title");

// 使用事件监听器来应用前景填充并更新文本值
slider.querySelector("input").addEventListener("input", event => {
	sliderValue.setAttribute("data-length", event.target.value);
	applyFill(event.target);
});
// 选择范围输入并传入 applyFill 函数
applyFill(slider.querySelector("input"));
// 此函数负责根据滑块值生成渐变前景色并设置背景
function applyFill(slider) {
	const percentage = (100 * (slider.value - slider.min)) / (slider.max - slider.min);
	const bg = `linear-gradient(90deg, ${sliderProps.fill} ${percentage}%, ${sliderProps.background} ${percentage +
		0.1}%)`;
	slider.style.background = bg;
	sliderValue.setAttribute("data-length", slider.value);
}

// 用于生成随机字符的函数集合
const randomFunc = {
	lower: getRandomLower,
	upper: getRandomUpper,
	number: getRandomNumber,
	symbol: getRandomSymbol,
};

// 随机生成函数
// 以下函数返回随机字符，用于构建密码
function getRandomLower() {
	return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
}
function getRandomUpper() {
	return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
}
function getRandomNumber() {
	return String.fromCharCode(Math.floor(Math.random() * 10) + 48);
}
function getRandomSymbol() {
	const symbols = '~!@#$%^&*()_+{}":?><;.,';
	return symbols[Math.floor(Math.random() * symbols.length)];
}

// 选择页面中需要的所有 DOM 元素

// 用于显示生成结果的视图框
const resultEl = document.getElementById("result");
// 输入滑块，用于更改密码长度
const lengthEl = document.getElementById("slider");

// 复选框，用于选择生成不同类型的密码字符
const uppercaseEl = document.getElementById("uppercase");
const lowercaseEl = document.getElementById("lowercase");
const numberEl = document.getElementById("number");
const symbolEl = document.getElementById("symbol");

// 生成按钮已移除（在 HTML 中删除），改为自动生成密码
// 结果视图框的容器
const resultContainer = document.querySelector(".result");
// 点击生成后显示的提示文本（右侧）
const copyInfo = document.querySelector(".result__info.right");
// 点击复制后显示的提示文本（左侧）
const copiedInfo = document.querySelector(".result__info.left");

// 点击结果视图可复制到剪贴板（保留点击自动复制行为）
resultEl.addEventListener("click", () => {
	const textarea = document.createElement("textarea");
	const password = resultEl.innerText;
	if (!password) return;
	textarea.value = password;
	document.body.appendChild(textarea);
	textarea.select();
	document.execCommand("copy");
	textarea.remove();

	// 显示复制成功提示
	const prevRight = copyInfo.innerText;
	const prevLeft = copiedInfo.innerText;
	copyInfo.style.transform = "translateY(200%)";
	copyInfo.style.opacity = "0";
	copiedInfo.innerText = "已复制";
	copiedInfo.style.transform = "translateY(0%)";
	copiedInfo.style.opacity = "0.95";

	// 1.2 秒后恢复原始提示文本和样式
	setTimeout(() => {
		copiedInfo.style.transform = "translateY(200%)";
		copiedInfo.style.opacity = "0";
		copyInfo.style.transform = "translateY(0%)";
		copyInfo.style.opacity = "0.75";
		copiedInfo.innerText = prevLeft;
		copyInfo.innerText = prevRight;
	}, 1200);
});

// 自动生成密码：在页面加载、滑块或选项变化时生成
function updatePasswordDisplay() {
    const length = +lengthEl.value;
    const hasLower = lowercaseEl.checked;
    const hasUpper = uppercaseEl.checked;
    const hasNumber = numberEl.checked;
    const hasSymbol = symbolEl.checked;
    resultEl.innerText = generatePassword(length, hasLower, hasUpper, hasNumber, hasSymbol) || "";
    copyInfo.style.transform = "translateY(0%)";
    copyInfo.style.opacity = "0.75";
    copiedInfo.style.transform = "translateY(200%)";
    copiedInfo.style.opacity = "0";
}

// 在滑块和复选框变化时自动更新
lengthEl.addEventListener("input", updatePasswordDisplay);
lowercaseEl.addEventListener("change", updatePasswordDisplay);
uppercaseEl.addEventListener("change", updatePasswordDisplay);
numberEl.addEventListener("change", updatePasswordDisplay);
symbolEl.addEventListener("change", updatePasswordDisplay);

// 页面加载时生成一次密码
window.addEventListener("load", updatePasswordDisplay);

// 负责生成密码并返回结果的函数
function generatePassword(length, lower, upper, number, symbol) {
	let generatedPassword = "";
	const typesCount = lower + upper + number + symbol;
	const typesArr = [{ lower }, { upper }, { number }, { symbol }].filter(item => Object.values(item)[0]);
	if (typesCount === 0) {
		return "";
	}
	for (let i = 0; i < length; i++) {
		typesArr.forEach(type => {
			const funcName = Object.keys(type)[0];
			generatedPassword += randomFunc[funcName]();
		});
	}
	return generatedPassword.slice(0, length);
}