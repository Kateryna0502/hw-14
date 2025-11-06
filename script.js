const cities = [
  { city: "Kiev", utc_offset: "+02:00" },
  { city: "London", utc_offset: "+00:00" },
  { city: "Paris", utc_offset: "+01:00" },
  { city: "Berlin", utc_offset: "+01:00" },
  { city: "Madrid", utc_offset: "+01:00" },
  { city: "Rome", utc_offset: "+01:00" },
  { city: "Amsterdam", utc_offset: "+01:00" },
  { city: "Vienna", utc_offset: "+01:00" },
  { city: "Warsaw", utc_offset: "+01:00" },
  { city: "Budapest", utc_offset: "+01:00" },
  { city: "Prague", utc_offset: "+01:00" },
  { city: "Zurich", utc_offset: "+01:00" },
  { city: "Stockholm", utc_offset: "+01:00" },
  { city: "Oslo", utc_offset: "+01:00" },
  { city: "Copenhagen", utc_offset: "+01:00" },
  { city: "Brussels", utc_offset: "+01:00" },
  { city: "Lisbon", utc_offset: "+00:00" },
  { city: "Athens", utc_offset: "+02:00" },
  { city: "Istanbul", utc_offset: "+03:00" },
  { city: "Moscow", utc_offset: "+03:00" },
  { city: "Dubai", utc_offset: "+04:00" },
  { city: "Beijing", utc_offset: "+08:00" },
  { city: "Tokyo", utc_offset: "+09:00" },
  { city: "Seoul", utc_offset: "+09:00" },
  { city: "Sydney", utc_offset: "+10:00" },
  { city: "Melbourne", utc_offset: "+10:00" },
  { city: "Auckland", utc_offset: "+12:00" },
  { city: "Los Angeles", utc_offset: "-08:00" },
  { city: "San Francisco", utc_offset: "-08:00" },
  { city: "New York", utc_offset: "-05:00" },
  { city: "Chicago", utc_offset: "-06:00" },
  { city: "Houston", utc_offset: "-06:00" },
  { city: "Toronto", utc_offset: "-05:00" },
  { city: "Vancouver", utc_offset: "-08:00" },
  { city: "Montreal", utc_offset: "-05:00" },
  { city: "Mexico City", utc_offset: "-06:00" },
  { city: "Bogota", utc_offset: "-05:00" },
  { city: "Lima", utc_offset: "-05:00" },
  { city: "São Paulo", utc_offset: "-03:00" },
  { city: "Rio de Janeiro", utc_offset: "-03:00" },
  { city: "Buenos Aires", utc_offset: "-03:00" },
  { city: "Santiago", utc_offset: "-04:00" },
  { city: "Lagos", utc_offset: "+01:00" },
  { city: "Johannesburg", utc_offset: "+02:00" },
  { city: "Nairobi", utc_offset: "+03:00" },
  { city: "Cairo", utc_offset: "+02:00" },
  { city: "Casablanca", utc_offset: "+00:00" },
  { city: "Riyadh", utc_offset: "+03:00" },
  { city: "Mumbai", utc_offset: "+05:30" },
  { city: "Delhi", utc_offset: "+05:30" },
  { city: "Karachi", utc_offset: "+05:00" },
  { city: "Dhaka", utc_offset: "+06:00" },
  { city: "Kolkata", utc_offset: "+05:30" },
  { city: "Kathmandu", utc_offset: "+05:45" },
  { city: "Jakarta", utc_offset: "+07:00" },
  { city: "Bangkok", utc_offset: "+07:00" },
  { city: "Singapore", utc_offset: "+08:00" },
  { city: "Hong Kong", utc_offset: "+08:00" },
  { city: "Taipei", utc_offset: "+08:00" },
  { city: "Manila", utc_offset: "+08:00" },
  { city: "Hanoi", utc_offset: "+07:00" },
  { city: "Kuala Lumpur", utc_offset: "+08:00" },
  { city: "Bangladesh City", utc_offset: "+06:00" },
  { city: "Tehran", utc_offset: "+03:30" },
  { city: "Baghdad", utc_offset: "+03:00" },
  { city: "Khartoum", utc_offset: "+02:00" },
  { city: "Algiers", utc_offset: "+01:00" },
  { city: "Accra", utc_offset: "+00:00" },
  { city: "Lagos", utc_offset: "+01:00" },
  { city: "Kinshasa", utc_offset: "+01:00" },
  { city: "Addis Ababa", utc_offset: "+03:00" },
  { city: "Dar es Salaam", utc_offset: "+03:00" },
  { city: "Kampala", utc_offset: "+03:00" },
  { city: "Casablanca", utc_offset: "+00:00" },
  { city: "Tunis", utc_offset: "+01:00" },
  { city: "Tripoli", utc_offset: "+02:00" },
  { city: "Rabat", utc_offset: "+00:00" },
  { city: "Amman", utc_offset: "+02:00" },
  { city: "Jerusalem", utc_offset: "+02:00" },
  { city: "Vienna", utc_offset: "+01:00" },
  { city: "Munich", utc_offset: "+01:00" },
  { city: "Hamburg", utc_offset: "+01:00" },
  { city: "Frankfurt", utc_offset: "+01:00" },
  { city: "Dublin", utc_offset: "+00:00" },
  { city: "Edinburgh", utc_offset: "+00:00" },
  { city: "Glasgow", utc_offset: "+00:00" },
  { city: "Birmingham", utc_offset: "+00:00" },
  { city: "Manchester", utc_offset: "+00:00" },
  { city: "Liverpool", utc_offset: "+00:00" },
  { city: "Sheffield", utc_offset: "+00:00" },
  { city: "Leeds", utc_offset: "+00:00" },
  { city: "Bristol", utc_offset: "+00:00" },
  { city: "Nottingham", utc_offset: "+00:00" },
  { city: "Leicester", utc_offset: "+00:00" },
  { city: "Berlin", utc_offset: "+01:00" },
  { city: "Hamburg", utc_offset: "+01:00" },
  { city: "Cologne", utc_offset: "+01:00" },
  { city: "Frankfurt am Main", utc_offset: "+01:00" },
  { city: "Stuttgart", utc_offset: "+01:00" },
  { city: "Düsseldorf", utc_offset: "+01:00" },
  { city: "Dortmund", utc_offset: "+01:00" },
  { city: "Essen", utc_offset: "+01:00" },
  { city: "Leipzig", utc_offset: "+01:00" },
  { city: "Dresden", utc_offset: "+01:00" },
  { city: "Hanover", utc_offset: "+01:00" },
  { city: "Nuremberg", utc_offset: "+01:00" },
  { city: "Bremen", utc_offset: "+01:00" },
  { city: "Duisburg", utc_offset: "+01:00" },
  { city: "Düsseldorf", utc_offset: "+01:00" },
  { city: "Tokyo", utc_offset: "+09:00" },
  { city: "Osaka", utc_offset: "+09:00" },
  { city: "Nagoya", utc_offset: "+09:00" },
  { city: "Kyoto", utc_offset: "+09:00" },
  { city: "Sapporo", utc_offset: "+09:00" },
  { city: "Fukuoka", utc_offset: "+09:00" },
  { city: "Kobe", utc_offset: "+09:00" },
  { city: "Yokohama", utc_offset: "+09:00" },
  { city: "Hiroshima", utc_offset: "+09:00" },
  { city: "Sendai", utc_offset: "+09:00" },
  { city: "Shizuoka", utc_offset: "+09:00" },
  { city: "Nagano", utc_offset: "+09:00" },
  { city: "Kitakyushu", utc_offset: "+09:00" },
  { city: "Chiba", utc_offset: "+09:00" },
  { city: "Saitama", utc_offset: "+09:00" },
  { city: "Seoul", utc_offset: "+09:00" },
  { city: "Busan", utc_offset: "+09:00" },
  { city: "Incheon", utc_offset: "+09:00" },
  { city: "Daegu", utc_offset: "+09:00" },
  { city: "Daejeon", utc_offset: "+09:00" },
  { city: "Gwangju", utc_offset: "+09:00" },
  { city: "Ulsan", utc_offset: "+09:00" },
  { city: "Bangalore", utc_offset: "+05:30" },
  { city: "Chennai", utc_offset: "+05:30" },
  { city: "Hyderabad", utc_offset: "+05:30" },
  { city: "Ahmedabad", utc_offset: "+05:30" },
  { city: "Pune", utc_offset: "+05:30" },
  { city: "Surat", utc_offset: "+05:30" },
  { city: "Jaipur", utc_offset: "+05:30" },
  { city: "Lucknow", utc_offset: "+05:30" },
  { city: "Kanpur", utc_offset: "+05:30" },
  { city: "Nagpur", utc_offset: "+05:30" },
  { city: "Indore", utc_offset: "+05:30" },
  { city: "Thane", utc_offset: "+05:30" },
  { city: "Bhopal", utc_offset: "+05:30" },
  { city: "Visakhapatnam", utc_offset: "+05:30" },
  { city: "Pimpri Chinchwad", utc_offset: "+05:30" },
  { city: "Patna", utc_offset: "+05:30" },
];

form.onsubmit = handleNewClock;

function handleNewClock(e) {
  e.preventDefault();

  const cityName = form.city.value;
  const offset = getOffset(cityName);

  if (offset === null) return alert("City timezone not found");

  const clock = new Clock(offset);

  clock.appendTo(list);
  clock.run();
}

class Clock {
  constructor(offset) {
    this.offset = offset;
    this.withDate = true;
    this.render();
    this.assignListeners();
  }

  render() {
    const li = document.createElement("li");

    li.innerHTML = `
      <time datetime="2013-12-25 11:12">
        <h3 class="date">2013-12-25</h3>
        <h2 class="time">11:12</h2>
      </time>
      <div>
        <button>Time</button>
        <button disabled>Date & time</button>
        <button>Remove</button>
      </div>
    `;

    this.element = li;
  }

  assignListeners() {
    const [timeBtn, dateTimeBtn, removeBtn] =
      this.element.querySelectorAll("button");
    const toggle = this.toggleDateView.bind(this);

    timeBtn.onclick = toggle;
    dateTimeBtn.onclick = toggle;

    removeBtn.onclick = () => {
      this.stop();
      this.element.remove();
    };
  }

  toggleDateView() {
    const h3 = this.element.querySelector("h3");
    const [timeBtn, dateTimeBtn] = this.element.querySelectorAll("button");

    this.withDate = !this.withDate;
    h3.hidden = !h3.hidden;
    timeBtn.disabled = !timeBtn.disabled;
    dateTimeBtn.disabled = !dateTimeBtn.disabled;
  }

  stop() {
    clearInterval(this.timerId);
  }

  /*   getCurrentDateTime() {
       const date = new Date;
       date.setMilliseconds(this.offset);
   
       const year = date.getUTCFullYear();
       const month = String(date.getUTCMonth() + 1).padStart(2, 0);
       const day = String(date.getUTCDate()).padStart(2, 0);
       const hours = String(date.getUTCHours()).padStart(2, 0);
       const minutes = String(date.getUTCMinutes()).padStart(2, 0);
   
       return `${year}-${month}-${day} ${hours}:${minutes}`;
     }
   
     getCurrentDate() {
       const date = new Date;
       date.setMilliseconds(this.offset);
   
       const year = date.getUTCFullYear();
       const month = String(date.getUTCMonth() + 1).padStart(2, 0);
       const day = String(date.getUTCDate()).padStart(2, 0);
   
       return `${year}-${month}-${day}`;
     }
    */
  getCurrentTime() {
    const date = new Date();
    date.setMilliseconds(this.offset);

    const hours = String(date.getUTCHours()).padStart(2, 0);
    const minutes = String(date.getUTCMinutes()).padStart(2, 0);
    const year = date.getUTCFullYear();
    const month = String(date.getUTCMonth() + 1).padStart(2, 0);
    const day = String(date.getUTCDate()).padStart(2, 0);

    return `${year}-${month}-${day} ${hours}:${minutes}`;
  }

  update() {
    const [timeEl, h3, h2] = this.element.querySelectorAll("*");
    const iso = this.getCurrentTime();
    const [date, time] = iso.split(" ");

    h3.innerText = date;
    timeEl.dateTime = iso;
    h2.innerText = time;
  }

  appendTo(parent) {
    parent.append(this.element);
  }

  run() {
    this.update();
    this.timerId = setInterval(this.update.bind(this), 1000);
    // setInterval(() => this.update(), 1000);
  }
}

function getOffset(city) {
  // let i;
  // for (let key in cities) {
  //   const c = cities[key].city;
  //   if (c.toLowerCase() == city.toLowerCase()) {
  //     i = key;
  //     break;
  //   }
  // }
  const i = cities.findIndex((c) => c.city.toLowerCase() == city.toLowerCase());

  if (i == -1) return null;

  const offset = cities[i].utc_offset;
  const [h, m] = offset.match(/\d+/g);

  return (h * 60 + +m) * 60 * 1000;
}

class User {
  static users = [];
  constructor(name, role) {
    if (role !== "admin" && role !== "user") {
      alert("Role must be either 'admin' or 'user'");
      return;
    }
    this.name = name;
    this.role = role;
    User.users.push(this);
  }

  getName() {
    return this.name;
  }

  changeName(newName) {
    this.name = newName;
  }

  getRole() {
    return this.role;
  }

  changeRole(role) {
    if (role !== "admin" && role !== "user") {
      alert("Role must be either 'admin' or 'user'");
      return;
    }
    this.role = role;
  }
}

const user = new User("Peter", "admin");
console.log("user", user);

user.changeName("Alex");
console.log("newUserName", user);

const user1 = new User("Bob", "user");
console.log("user1", user1);

user1.changeRole("newUser");
console.log("newUser1Role", user1);

console.log("users", User.users);

class Admin {
  addUser(name, role) {
    return new User(name, role);
  }

  removeUser(name) {
    const index = User.users.findIndex((user) => user.getName() === name);
    if (index !== -1) {
      User.users.splice(index, 1);
    } else {
      alert("User not found");
    }
  }

  changeUserRole(name, role) {
    const user = User.users.find((user) => user.getName() === name);
    if (user) {
      user.getRole !== role
        ? user.changeRole(role)
        : alert("The user has this role set");
    } else {
      alert("User not found");
    }
  }

  getAllUsers() {
    return User.users;
  }

  removeAllUsers() {
    User.users.length = 0;
  }
}
const admin = new Admin();

admin.addUser("Ivan", "user");
console.log("addUser", User.users);

admin.changeUserRole("Bob", "admin");
console.log("changeUserRole", User.users);

console.log("getAllUsers", admin.getAllUsers());

// admin.removeUser("Alex");
// console.log("removeUser", User.users);

// admin.removeAllUsers();
// console.log("removeAllUsers", User.users);
