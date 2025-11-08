let prompt = document.querySelector("#prompt");
let submitbtn = document.querySelector("#submit");
let chatContainer = document.querySelector(".chat-container");
let imagebtn = document.querySelector("#image");
let image = document.querySelector("#image img");
let imageinput = document.querySelector("#image input");

const Api_Url =
  "https://generativelanguage.googleapis.com/v1beta/models/gemini-2.5-flash:generateContent?key=AIzaSyAzBRfyuCznqiO9W5xCjPgVWpyWq6edx6s";

let user = {
  message: null,
  file: {
    mime_type: null,
    data: null,
  },
};


const collegeData = {
  className: "B.Tech 1st Sem",
  sections: {
    A: {
      timetable: {
        Monday: [
          { time: "9:00 AM", subject: "Maths" },
          { time: "10:00 AM", subject: "DBMS" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "Physics" },
        ],
        Tuesday: [
          { time: "9:00 AM", subject: "C Programming" },
          { time: "10:00 AM", subject: "Maths" },
          { time: "11:00 AM", subject: "DBMS" },
          { time: "1:00 PM", subject: "Physics" },
        ],
        Wednesday: [
          { time: "9:00 AM", subject: "Physics" },
          { time: "10:00 AM", subject: "C Programming" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "DBMS" },
        ],
        Thursday: [
          { time: "9:00 AM", subject: "Maths" },
          { time: "10:00 AM", subject: "DBMS" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "Physics" },
        ],
        Friday: [
          { time: "9:00 AM", subject: "Physics" },
          { time: "10:00 AM", subject: "Maths" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "DBMS" },
        ],
        Saturday: [
          { time: "9:00 AM", subject: "Maths" },
          { time: "10:00 AM", subject: "DBMS" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "Physics" },
        ],
      },
    },
    B: {
      timetable: {
        Monday: [
          { time: "9:00 AM", subject: "DBMS" },
          { time: "10:00 AM", subject: "Physics" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "Maths" },
        ],
        Tuesday: [
          { time: "9:00 AM", subject: "C Programming" },
          { time: "10:00 AM", subject: "DBMS" },
          { time: "11:00 AM", subject: "Maths" },
          { time: "1:00 PM", subject: "Physics" },
        ],
        Wednesday: [
          { time: "9:00 AM", subject: "Physics" },
          { time: "10:00 AM", subject: "C Programming" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "DBMS" },
        ],
        Thursday: [
          { time: "9:00 AM", subject: "Maths" },
          { time: "10:00 AM", subject: "DBMS" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "Physics" },
        ],
        Friday: [
          { time: "9:00 AM", subject: "Physics" },
          { time: "10:00 AM", subject: "Maths" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "DBMS" },
        ],
        Saturday: [
          { time: "9:00 AM", subject: "Maths" },
          { time: "10:00 AM", subject: "DBMS" },
          { time: "12:00 PM", subject: "Break" },
          { time: "1:00 PM", subject: "Physics" },
        ],
      },
    },
  },
  assignments: {
    Maths: [
      { title: "Algebra Assignment", due: "2025-10-20" },
      { title: "Calculus Assignment", due: "2025-10-25" },
    ],
    DBMS: [{ title: "ER Diagram Assignment", due: "2025-10-22" }],
    Physics: [{ title: "Laws of Motion Assignment", due: "2025-10-23" }],
    "C Programming": [{ title: "Loops Assignment", due: "2025-10-21" }],
  },


  exams: {
    "MST 1": [
      { date: "2025-11-05", subject: "Maths" },
      { date: "2025-11-07", subject: "Physics" },
      { date: "2025-11-09", subject: "DBMS" },
      { date: "2025-11-11", subject: "C Programming" },
    ],
    "MST 2": [
      { date: "2026-01-10", subject: "Maths" },
      { date: "2026-01-12", subject: "Physics" },
      { date: "2026-01-14", subject: "DBMS" },
      { date: "2026-01-16", subject: "C Programming" },
    ],
    "End Semester": [
      { date: "2026-05-01", subject: "Maths" },
      { date: "2026-05-04", subject: "Physics" },
      { date: "2026-05-06", subject: "DBMS" },
      { date: "2026-05-08", subject: "C Programming" },
    ],
  },
};


function generateDatesheetTable() {
  let html = `<h3>${collegeData.className} Exam Datesheet</h3>`;
  for (const [examName, exams] of Object.entries(collegeData.exams)) {
    html += `<h4>${examName}</h4>`;
    html += `
      <table border="1" cellspacing="0" cellpadding="6" style="border-collapse: collapse; width: 100%; text-align: left;">
        <tr style="background-color: #f0f0f0;"><th>Date</th><th>Subject</th></tr>`;
    exams.forEach((exam) => {
      html += `<tr><td>${exam.date}</td><td>${exam.subject}</td></tr>`;
    });
    html += `</table><br>`;
  }
  return html;
}


function generateTimetableTable(sectionData, sectionName) {
  let tableHTML = `<h3>${collegeData.className} - Section ${sectionName} Timetable</h3>`;
  for (const [day, schedule] of Object.entries(sectionData.timetable)) {
    tableHTML += `
      <h4>${day}</h4>
      <table border="1" cellspacing="0" cellpadding="6" style="border-collapse: collapse; width: 100%; text-align: left;">
        <tr style="background-color: #f0f0f0;"><th>Time</th><th>Subject</th></tr>`;
    schedule.forEach((slot) => {
      tableHTML += `<tr><td>${slot.time}</td><td>${slot.subject}</td></tr>`;
    });
    tableHTML += `</table><br>`;
  }
  return tableHTML;
}


function detectSection(userMessage) {
  let sectionMatch = userMessage.match(/section\s*([a-zA-Z])/i);
  let sectionKey = sectionMatch ? sectionMatch[1].toUpperCase() : null;
  if (!sectionKey || !collegeData.sections[sectionKey]) {
    sectionKey = Object.keys(collegeData.sections)[0]; // default first section
  }
  return sectionKey;
}


async function generateResponse(aiChatBox) {
  let text = aiChatBox.querySelector(".ai-chat-area");

  let fullMessage =
    `User Message: ${user.message}\n\n` +
    `Class: ${collegeData.className}\n` +
    `Sections Data:\n${JSON.stringify(collegeData.sections, null, 2)}\n` +
    `Assignments:\n${JSON.stringify(collegeData.assignments, null, 2)}\n` +
    `Exams:\n${JSON.stringify(collegeData.exams, null, 2)}`;

  let RequestOption = {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      contents: [
        {
          parts: [{ text: fullMessage }, ...(user.file.data ? [{ inline_data: user.file }] : [])],
        },
      ],
    }),
  };

  try {
    let response = await fetch(Api_Url, RequestOption);
    let data = await response.json();

    let apiResponse = data.candidates[0].content.parts[0].text.replace(/\*\*(.*?)\*\*/g, "$1").trim();

    
    if (user.message.toLowerCase().includes("timetable")) {
      let sectionKey = detectSection(user.message);
      let sectionData = collegeData.sections[sectionKey];
      text.innerHTML = generateTimetableTable(sectionData, sectionKey);
    } else if (user.message.toLowerCase().includes("assignment")) {
      let assignmentsHTML = `<h3>${collegeData.className} Assignments</h3>`;
      for (const [subject, tasks] of Object.entries(collegeData.assignments)) {
        assignmentsHTML += `<h4>${subject}</h4><ul>`;
        tasks.forEach((task) => {
          assignmentsHTML += `<li>${task.title} (Due: ${task.due})</li>`;
        });
        assignmentsHTML += `</ul>`;
      }
      text.innerHTML = assignmentsHTML;

    
    } else if (
      user.message.toLowerCase().includes("datesheet") ||
      user.message.toLowerCase().includes("exam") ||
      user.message.toLowerCase().includes("mst")
    ) {
      text.innerHTML = generateDatesheetTable();

    } else {
      text.innerHTML = apiResponse;
    }
  } catch (error) {
    console.log(error);
    text.innerHTML = "⚠️ Error fetching response. Please try again.";
  } finally {
    chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });
    image.src = `img.svg`;
    image.classList.remove("choose");
    user.file = { mime_type: null, data: null };
  }
}


function createChatBox(html, classes) {
  let div = document.createElement("div");
  div.innerHTML = html;
  div.classList.add(classes);
  return div;
}


function handlechatResponse(userMessage) {
  user.message = userMessage;
  let html = `<img src="660611.png" alt="User" id="userImage" width="8%">
  <div class="user-chat-area">
  ${user.message}
  ${user.file.data ? `<img src="data:${user.file.mime_type};base64,${user.file.data}" class="chooseimg"/>` : ""}
  </div>`;

  prompt.value = "";
  let userChatBox = createChatBox(html, "user-chat-box");
  chatContainer.appendChild(userChatBox);
  chatContainer.scrollTo({ top: chatContainer.scrollHeight, behavior: "smooth" });

  setTimeout(() => {
    let html = `<img src="pic.webp" alt="" id="aiImage" width="8%">
      <div class="ai-chat-area">
      <img src="loading.gif" alt="" class="load" width="50px">
      </div>`;
    let aiChatBox = createChatBox(html, "ai-chat-box");
    chatContainer.appendChild(aiChatBox);
    generateResponse(aiChatBox);
  }, 600);
}


prompt.addEventListener("keydown", (e) => {
  if (e.key === "Enter") handlechatResponse(prompt.value);
});
submitbtn.addEventListener("click", () => handlechatResponse(prompt.value));

imageinput.addEventListener("change", () => {
  const file = imageinput.files[0];
  if (!file) return;
  let reader = new FileReader();
  reader.onload = (e) => {
    let base64string = e.target.result.split(",")[1];
    user.file = { mime_type: file.type, data: base64string };
    image.src = `data:${user.file.mime_type};base64,${user.file.data}`;
    image.classList.add("choose");
  };
  reader.readAsDataURL(file);
});

imagebtn.addEventListener("click", () => {
  imagebtn.querySelector("input").click();
});
