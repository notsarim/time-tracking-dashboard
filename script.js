let dateFilter = "weekly";
let activities;
const container = document.querySelector(".container");
const dateFilterButtons = document.querySelectorAll(".btn-date-filter");

dateFilterButtons.forEach((button) => {
  console.log("Attaching click handler to buttons", button);
  button.addEventListener("click", function (e) {
    console.log("Button Clicked!");
    dateFilter = e.target.textContent.toLowerCase();
    console.log(dateFilter);

    document.querySelectorAll(".info-card").forEach((card) => card.remove());

    updateUI(activities);

    dateFilterButtons.forEach((button) => button.classList.remove("active"));
    e.target.classList.add("active");
  });
});

console.log("Script is running, found buttons", dateFilterButtons);

const getData = async function () {
  try {
    const response = await fetch("./data.json");

    if (!response.ok) {
      throw new Error(`HTTP Error! Status: ${response.status}`);
    }

    const data = await response.json();
    return data;
  } catch (error) {
    console.log(`Failed to fetch. ${error}`);
  }
};

function updateUI(activities) {
  let timeframe;
  switch (dateFilter) {
    case "daily":
      timeframe = "Day";
      break;
    case "monthly":
      timeframe = "Month";
      break;
    default:
      timeframe = "Week";
  }

  activities.forEach((activity) => {
    const activityCard = `    
    <div class="card info-card ${activity.title.toLowerCase()}">
      <div class="card-header card-header-${activity.title.toLowerCase().split(" ").join("-")}">
        <img class="card-header-img" src="./images/icon-${activity.title.toLowerCase().split(" ").join("-")}.svg"/>
      </div>
      <div class="card-content ${activity.title.toLowerCase()}">
        <div class="activity">
          <h4 class="activity-name">${activity.title}</h4>
            <img class="elipses" src="./images/icon-ellipsis.svg"/>

        </div>

        <div class="activity-hours">
          <span class="activity-hours-current">${activity.timeframes[dateFilter].current}hrs</span>
          <span class="activity-hours-last">Last ${timeframe} - ${activity.timeframes[dateFilter].previous}hrs</span>
        </div>
      </div>
    </div>`;

    container.insertAdjacentHTML("beforeend", activityCard);
  });
}

async function init() {
  activities = await getData();
  console.log(activities);

  updateUI(activities);
}

init();
