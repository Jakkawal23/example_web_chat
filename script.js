// ฟังก์ชันโหลดแชท
function loadChat(chatId) {
  const chatContent = document.getElementById("chatContent");
  // ตัวอย่างการโหลดแชท
  chatContent.innerHTML = `
    <div class="chat-message ai mb-4">
      <div class="bg-gray-700 p-4 rounded-lg">
        Hi, I'm DeepSeek. How can I help you today?
      </div>
    </div>
  `;
}

// ฟังก์ชันโหลด Tab
function loadTab(tabId) {
  const chatContent = document.getElementById("chatContent");
  let content = "";

  switch (tabId) {
    case "education":
      content = `
        <div class="chat-message ai mb-4">
          <div class="bg-gray-700 p-4 rounded-lg">
            <h2 class="text-xl font-bold mb-2">ประวัติการศึกษา</h2>
            <p>จบการศึกษาจากมหาวิทยาลัย XYZ สาขาวิทยาการคอมพิวเตอร์</p>
          </div>
        </div>
      `;
      break;
    case "experience":
      content = `
        <div class="chat-message ai mb-4">
          <div class="bg-gray-700 p-4 rounded-lg">
            <h2 class="text-xl font-bold mb-2">ประสบการณ์การทำงาน</h2>
            <p>เคยทำงานเป็นนักพัฒนาซอฟต์แวร์ที่บริษัท ABC เป็นเวลา 3 ปี</p>
          </div>
        </div>
      `;
      break;
    case "skills":
      content = `
        <div class="chat-message ai mb-4">
          <div class="bg-gray-700 p-4 rounded-lg">
            <h2 class="text-xl font-bold mb-2">ทักษะ</h2>
            <ul>
              <li>JavaScript</li>
              <li>React</li>
              <li>Tailwind CSS</li>
            </ul>
          </div>
        </div>
      `;
      break;
    default:
      content = `
        <div class="chat-message ai mb-4">
          <div class="bg-gray-700 p-4 rounded-lg">
            Hi, I'm DeepSeek. How can I help you today?
          </div>
        </div>
      `;
  }

  chatContent.innerHTML = content;
}

// ฟังก์ชันส่งข้อความ
function sendMessage() {
  const input = document.getElementById("chatInput");
  const message = input.value.trim();
  if (message === "") return;

  const chatContent = document.getElementById("chatContent");

  // เพิ่มข้อความของผู้ใช้
  const userMessage = document.createElement("div");
  userMessage.className = "chat-message user mb-4";
  userMessage.innerHTML = `
    <div class="bg-blue-500 p-4 rounded-lg">
      ${message}
    </div>
  `;
  chatContent.appendChild(userMessage);

  // ล้าง input
  input.value = "";

  // เพิ่มข้อความของ AI (จำลอง)
  setTimeout(() => {
    const aiMessage = document.createElement("div");
    aiMessage.className = "chat-message ai mb-4";
    aiMessage.innerHTML = `
      <div class="bg-gray-700 p-4 rounded-lg">
        นี่คือข้อความตอบกลับจาก AI
      </div>
    `;
    chatContent.appendChild(aiMessage);

    // เลื่อนไปที่ข้อความล่าสุด
    chatContent.scrollTop = chatContent.scrollHeight;
  }, 1000);
}

// ฟังก์ชันเริ่มแชทใหม่
function newChat() {
  const chatContent = document.getElementById("chatContent");
  chatContent.innerHTML = `
    <div class="chat-message ai mb-4">
      <div class="bg-gray-700 p-4 rounded-lg">
        Hi, I'm DeepSeek. How can I help you today?
      </div>
    </div>
  `;
}

// โหลดหน้าเริ่มต้น
window.onload = () => {
  loadChat("chat1"); // โหลดแชทแรก
};