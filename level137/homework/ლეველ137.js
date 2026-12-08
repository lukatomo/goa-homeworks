//1
// 1. ცვლადის შექმნა გაკვეთილის მასალით
let username = "LocalStorage გაკვეთილი";

// 2. შენახვა LocalStorage-ში username სახელით
localStorage.setItem("username", username);

// 3. ინფორმაციის მიღება getItem()-ით
let savedUsername = localStorage.getItem("username");

// 4. კონსოლში გამოტანა
console.log(savedUsername);

//დავალება 2
// 1. სამი ცვლადის შექმნა გაკვეთილის მასალაზე
let name = "გაკვეთილის მასალა";
let age = 25;
let city = "Tbilisi";

// 2. თითოეულის შენახვა LocalStorage-ში
localStorage.setItem("name", name);
localStorage.setItem("age", age);
localStorage.setItem("city", city);

// 3. სამივე ინფორმაციის მიღება LocalStorage-დან
let storedName = localStorage.getItem("name");
let storedAge = localStorage.getItem("age");
let storedCity = localStorage.getItem("city");

// 4. კონსოლში გამოტანა
console.log(`My name is ${storedName}.`);
console.log(`I am ${storedAge} years old.`);
console.log(`I live in ${storedCity}.`);

//დავლება 3
// 1. სამი ინფორმაციის შენახვა LocalStorage-ში
localStorage.setItem("username", "გაკვეთილი 5 - JSON");
localStorage.setItem("email", "teacher@school.ge");
localStorage.setItem("password", "lessonSecret123");

// 2. მხოლოდ password-ის წაშლა removeItem()-ით
localStorage.removeItem("password");

// 3. დანარჩენი ორის გამოტანა კონსოლში
console.log(localStorage.getItem("username"));
console.log(localStorage.getItem("email"));

//4
// 1. 5 სხვადასხვა ინფორმაციის შენახვა
localStorage.setItem("topic1", "Variables");
localStorage.setItem("topic2", "Arrays");
localStorage.setItem("topic3", "Objects");
localStorage.setItem("topic4", "JSON");
localStorage.setItem("topic5", "LocalStorage");

// 2. ჩანაწერების რაოდენობის გაგება length-ით
console.log(localStorage.length);

// 3. ორი ჩანაწერის წაშლა
localStorage.removeItem("topic4");
localStorage.removeItem("topic5");

// 4. რაოდენობის ხელახლა შემოწმება
console.log(localStorage.length);

//6
let movies = ["HTML Basics", "CSS Flexbox", "JavaScript Arrays", "LocalStorage"];

// 1 & 2. Array-ის შენახვა LocalStorage-ში movies სახელით JSON.stringify()-ით
localStorage.setItem("movies", JSON.stringify(movies));

// 3 & 4. მიღება getItem()-ით და Array-ად გადაქცევა JSON.parse()-ით
let parsedMovies = JSON.parse(localStorage.getItem("movies"));

// 5. თითოეული მასალის გამოტანა კონსოლში for...of ციკლით
for (let movie of parsedMovies) {
    console.log(movie);
}

//7
let user = {
    name: "JavaScript LocalStorage",
    age: 20,
    city: "Tbilisi",
    profession: "Lesson Material"
};

// 1 & 2. Object-ის შენახვა LocalStorage-ში JSON.stringify()-ით
localStorage.setItem("user", JSON.stringify(user));

// 3. მიღება და Object-ად გარდაქმნა JSON.parse()-ით
let parsedUser = JSON.parse(localStorage.getItem("user"));

// 4. ასაკის (ან გაკვეთილის კოდის/საათის) შეცვლა 21-ით
parsedUser.age = 21;

// 5. განახლებული Object-ის ხელახლა შენახვა LocalStorage-ში
localStorage.setItem("user", JSON.stringify(parsedUser));

// 6. ყველა ინფორმაციის დაბეჭდვა
let updatedUser = JSON.parse(localStorage.getItem("user"));
console.log(updatedUser);

// 8) localStorage-ის ძირითადი ოპერაციები

// 1. შეინახე LocalStorage-ში 6 სხვადასხვა ჩანაწერი
localStorage.setItem("item1", "Value 1");
localStorage.setItem("item2", "Value 2");
localStorage.setItem("item3", "Value 3");
localStorage.setItem("item4", "Value 4");
localStorage.setItem("item5", "Value 5");
localStorage.setItem("item6", "Value 6");

// 2. გამოიტანე ჩანაწერების რაოდენობა
console.log("რაოდენობა:", localStorage.length); // 6

// 3. წაშალე ერთი კონკრეტული ჩანაწერი removeItem()-ით
localStorage.removeItem("item3");

// 4. გამოიტანე განახლებული რაოდენობა
console.log("განახლებული რაოდენობა:", localStorage.length); // 5

// 5. გამოიყენე clear() და წაშალე ყველა ჩანაწერი
localStorage.clear();

// 6. კიდევ ერთხელ შეამოწმე length
console.log("გასუფთავების შემდეგ რაოდენობა:", localStorage.length); // 0

//9
let students = [
  { name: "Nika", score: 85 },
  { name: "Gio", score: 92 },
  { name: "Ana", score: 78 },
  { name: "Mariam", score: 95 }
];

// 1. შეინახე სტუდენტების Array LocalStorage-ში
localStorage.setItem("students", JSON.stringify(students));

// 2. მიიღე შენახული ინფორმაცია და გარდაქმენი Array-ად
let storedStudents = JSON.parse(localStorage.getItem("students")) || [];

// 3. დაამატე ახალი სტუდენტი: { name: "Luka", score: 88 }
storedStudents.push({ name: "Luka", score: 88 });

// 4. შეცვალე ანას ქულა 90-ით
let ana = storedStudents.find((student) => student.name === "Ana");
if (ana) {
  ana.score = 90;
}

// 5. განახლებული Array შეინახე LocalStorage-ში
localStorage.setItem("students", JSON.stringify(storedStudents));

// 6. გამოიტანე ყველა სტუდენტის სახელი და ქულა
let finalStudents = JSON.parse(localStorage.getItem("students"));
finalStudents.forEach((student) => {
  console.log(`${student.name}: ${student.score}`);
});

//10
let cart = [
  { name: "Laptop", price: 2500 },
  { name: "Mouse", price: 80 },
  { name: "Keyboard", price: 150 }
];

// 1. შეინახე კალათა LocalStorage-ში
localStorage.setItem("cart", JSON.stringify(cart));

// 2. მიიღე შენახული კალათა
let storedCart = JSON.parse(localStorage.getItem("cart")) || [];

// 3. დაამატე ახალი პროდუქტი "Monitor", რომლის ფასია 700
storedCart.push({ name: "Monitor", price: 700 });

// 4. წაშალე "Mouse" Array-დან
storedCart = storedCart.filter((item) => item.name !== "Mouse");

// 5. გამოთვალე კალათაში არსებული პროდუქტების საერთო ღირებულება
let totalPrice = storedCart.reduce((sum, item) => sum + item.price, 0);

// 6. შეინახე განახლებული კალათა LocalStorage-ში
localStorage.setItem("cart", JSON.stringify(storedCart));

// 7. გამოიტანე საბოლოო კალათა და საერთო ღირებულება
console.log("საბოლოო კალათა:", storedCart);
console.log("საერთო ღირებულება:", totalPrice); // 2500 + 150 + 700 = 3350   