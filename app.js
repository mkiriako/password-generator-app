// გამოსატანი ველი და კოპირება
const passwordOutput = document.getElementById("password-output");
const copyBtn = document.getElementById("copy-btn");
const copyText = document.getElementById("copy-text");

// პაროლის სიგრძე და სლაიდერი
const lengthSlider = document.getElementById("length-slider");
const lengthVal = document.getElementById("length-val");

// ჩექბოქსები
const uppercaseCb = document.getElementById("uppercase");
const lowercaseCb = document.getElementById("lowercase");
const numbersCb = document.getElementById("numbers");
const symbolsCb = document.getElementById("symbols");

// სიძლიერის ინდიკატორები
const strengthText = document.getElementById("strength-text");
const bars = document.querySelectorAll(".bar"); // querySelectorAll-ით ვიჭერთ ოთხივე ხაზს ერთად (როგორც მასივს)

// გენერაციის ღილაკი
const generateBtn = document.getElementById("generate-btn");

//მონაცემთა ბაზა

const UPPERCASE_CHARS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
const LOWERCASE_CHARS = "abcdefghijklmnopqrstuvwxyz";
const NUMBER_CHARS = "0123456789";
const SYMBOL_CHARS = "!@#$%^&*()_+~`|}{[]:;?><,./-=";

// სლაიდერის მნიშვნელობის განახლება რეალურ დროში
lengthSlider.addEventListener("input", (e) => {
  lengthVal.textContent = e.target.value;
  generatePassword();
  updateSliderBackground();
});

const allCheckboxes = [uppercaseCb, lowercaseCb, numbersCb, symbolsCb];
allCheckboxes.forEach((checkbox) => {
  checkbox.addEventListener("change", generatePassword);
});
function updateSliderBackground() {
  const min = lengthSlider.min;
  const max = lengthSlider.max;
  const val = lengthSlider.value;
  // ვითვლით პროცენტულობას (მაგ: თუ 10-ზეა, იქნება 50%)
  const percentage = ((val - min) / (max - min)) * 100;

  // CSS-ის დინამიური შეცვლა
  lengthSlider.style.background = `linear-gradient(to right, var(--clr-neon-green) ${percentage}%, var(--clr-bg-main) ${percentage}%)`;
}
function generatePassword() {
  let charPool = "";
  let generatedPassword = "";
  const length = parseInt(lengthSlider.value); // ვიღებთ სლაიდერის ამჟამინდელ მნიშვნელობას

  // 1. ვაერთიანებთ სიმბოლოებს მონიშნული ჩექბოქსების მიხედვით
  if (uppercaseCb.checked) charPool += UPPERCASE_CHARS;
  if (lowercaseCb.checked) charPool += LOWERCASE_CHARS;
  if (numbersCb.checked) charPool += NUMBER_CHARS;
  if (symbolsCb.checked) charPool += SYMBOL_CHARS;

  // 2. ვამოწმებთ, არის თუ არა თუნდაც ერთი ჩექბოქსი მონიშნული
  if (charPool === "") {
    passwordOutput.value = ""; // ვასუფთავებთ ველს
    updateStrength();
    return; // ფუნქცია წყვეტს მუშაობას, რადგან სიმბოლოები არ გვაქვს
  }

  // 3. ვაგენერირებთ შემთხვევით პაროლს
  for (let i = 0; i < length; i++) {
    const randomIndex = Math.floor(Math.random() * charPool.length);
    generatedPassword += charPool[randomIndex];
  }

  // 4. გამოგვაქვს შედეგი ეკრანზე
  passwordOutput.value = generatedPassword;
  updateStrength();
}

// Generate ღილაკზე დაჭერისას ვიძახებთ პაროლის შექმნის ფუნქციას
generateBtn.addEventListener("click", generatePassword);

copyBtn.addEventListener("click", async () => {
  // თუ პაროლის ველი ცარიელია, ფუნქცია ჩერდება და არაფერს აკოპირებს
  if (!passwordOutput.value) return;

  try {
    // ვაკოპირებთ გენერირებულ პაროლს მომხმარებლის Clipboard-ში
    await navigator.clipboard.writeText(passwordOutput.value);

    // ვაჩენთ წარწერას "COPIED"
    copyText.style.display = "block";

    // setTimeout-ის დახმარებით, 2 წამის შემდეგ წარწერას ისევ ვაქრობთ
    setTimeout(() => {
      copyText.style.display = "none";
    }, 2000);
  } catch (err) {
    console.error("კოპირება ვერ მოხერხდა!", err);
  }
});

function updateStrength() {
  const length = parseInt(lengthSlider.value);
  let checkedCount = 0;

  // ვითვლით, რამდენი ტიპის სიმბოლოა არჩეული (რამდენი ჩექბოქსია მონიშნული)
  if (uppercaseCb.checked) checkedCount++;
  if (lowercaseCb.checked) checkedCount++;
  if (numbersCb.checked) checkedCount++;
  if (symbolsCb.checked) checkedCount++;

  // 1. ჯერ ვასუფთავებთ წინა ფერებს ოთხივე ხაზზე
  bars.forEach((bar) => {
    bar.style.backgroundColor = "transparent";
    bar.style.borderColor = "var(--clr-text-white)";
  });
  //   strengthText.textContent = "";

  // თუ არაფერია მონიშნული ან სიგრძე 0-ია
  if (length === 0 || checkedCount === 0) {
    strengthText.textContent = "";
    return;
  }

  let strengthLabel = "";
  let activeBars = 0;
  let barColor = "";

  // 2. სიძლიერის შეფასების მარტივი ალგორითმი
  if (checkedCount === 1 || length < 6) {
    // ძალიან სუსტი (1 წითელი ხაზი)
    strengthLabel = "TOO WEAK";
    activeBars = 1;
    barColor = "var(--clr-strength-weak)";
  } else if (checkedCount === 2 || length < 8) {
    // სუსტი (2 ნარინჯისფერი ხაზი)
    strengthLabel = "WEAK";
    activeBars = 2;
    barColor = "var(--clr-strength-fair)";
  } else if (checkedCount === 3 || length < 11) {
    // საშუალო (3 ყვითელი ხაზი)
    strengthLabel = "MEDIUM";
    activeBars = 3;
    barColor = "var(--clr-strength-good)";
  } else {
    // ძლიერი (4 მწვანე ხაზი)
    strengthLabel = "STRONG";
    activeBars = 4;
    barColor = "var(--clr-strength-strong)";
  }

  // 3. ტექსტის განახლება ეკრანზე
  strengthText.textContent = strengthLabel;

  // 4. შესაბამისი რაოდენობის ხაზების გაფერადება
  for (let i = 0; i < activeBars; i++) {
    bars[i].style.backgroundColor = barColor;
    bars[i].style.borderColor = barColor;
  }
}
generatePassword();
updateSliderBackground();
