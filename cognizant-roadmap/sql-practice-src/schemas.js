/* Practice databases. Each schema builds deterministic data from a seed, so every question
   has a visible sample dataset (seed 1) and hidden test datasets (seeds 2, 3). */
(function (root) {
  function rng(seed) {
    let a = seed * 2654435761 >>> 0;
    const f = () => { a |= 0; a = a + 0x6D2B79F5 | 0; let t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
    const R = {
      f, int: (a, b) => a + Math.floor(f() * (b - a + 1)), pick: arr => arr[Math.floor(f() * arr.length)], chance: p => f() < p,
      dec: (a, b, d = 2) => Math.round((a + f() * (b - a)) * 10 ** d) / 10 ** d,
      date: (y1, y2) => `${R.int(y1, y2)}-${String(R.int(1, 12)).padStart(2, "0")}-${String(R.int(1, 28)).padStart(2, "0")}`,
      time: (h1 = 0, h2 = 23) => `${String(R.int(h1, h2)).padStart(2, "0")}:${String(R.int(0, 59)).padStart(2, "0")}:${String(R.int(1, 59)).padStart(2, "0")}`,
      shuffle: arr => { arr = arr.slice(); for (let i = arr.length - 1; i > 0; i--) { const j = Math.floor(f() * (i + 1)); [arr[i], arr[j]] = [arr[j], arr[i]]; } return arr; },
      sample: (arr, k) => R.shuffle(arr).slice(0, k)
    };
    return R;
  }
  const FN = ["Aarav","Aditi","Amit","Ananya","Arjun","Bhavna","Chirag","Deepa","Divya","Farhan","Gaurav","Isha","Karan","Kavya","Lokesh","Meera","Mohit","Neha","Nikhil","Pooja","Rahul","Riya","Rohan","Sanjay","Simran","Sneha","Tarun","Varun","Vikram","Zoya","John","Emma","Oliver","Sophia","Noah","Olivia","Mason","Ava","Ethan","Mia","Jason","Alison","Robert","Sarah","Tom","Monica","Shane","Leo","Carlos","Boris"];
  const LN = ["Sharma","Verma","Iyer","Reddy","Patel","Gupta","Nair","Singh","Khan","Das","Mehta","Joshi","Rao","Kapoor","Bose","Smith","Johnson","Brown","Wilson","Taylor","Anderson","Thomas","Jackson","Harrison","Robinson","Davidson","Wilkinson","Morrison","Doe","Lee"];
  const CITY = ["Bangalore","Chennai","Hyderabad","Pune","Mumbai","Delhi","Kolkata","Cochin","Noida","Jaipur"];
  const uniqNames = (R, n) => { const s = new Set(), out = []; while (out.length < n) { const a = R.pick(FN), b = R.pick(LN); if (!s.has(a + b)) { s.add(a + b); out.push([a, b]); } } return out; };
  const phone = R => String(R.int(6, 9)) + String(R.int(100000000, 999999999));
  const mail = (a, b, R, dom) => `${a}.${b}${R.int(1, 99)}@${dom || R.pick(["gmail.com", "yahoo.com", "outlook.com", "mail.com"])}`.toLowerCase();

  const S = {};

  /* ---------------------------------------------------------------- hospital (from the exam schema) */
  S.hospital = {
    name: "Hospital Management",
    tables: {
      department: [["DepartmentID","INT","PK"],["DepartmentName","VARCHAR(100)"],["Location","VARCHAR(100)"],["PhoneNumber","VARCHAR(20)"],["HeadDoctorID","INT"]],
      doctor: [["DoctorID","INT","PK"],["FirstName","VARCHAR(50)"],["LastName","VARCHAR(50)"],["Gender","VARCHAR(10)"],["DateOfBirth","DATE"],["Phone","VARCHAR(20)"],["Email","VARCHAR(100)"],["Address","VARCHAR(200)"],["Specialty","VARCHAR(100)"],["DepartmentID","INT","FK department"],["EmploymentDate","DATE"],["Salary","DECIMAL(15,2)"]],
      patient: [["PatientID","INT","PK"],["FirstName","VARCHAR(50)"],["LastName","VARCHAR(50)"],["Gender","VARCHAR(10)"],["DateOfBirth","DATE"],["Phone","VARCHAR(20)"],["Email","VARCHAR(100)"],["Address","VARCHAR(200)"],["InsuranceProvider","VARCHAR(100)"],["EmergencyContactName","VARCHAR(100)"],["EmergencyContactPhone","VARCHAR(20)"],["PrimaryDoctorID","INT","FK doctor"],["AdmissionDate","DATE"],["DischargeDate","DATE"]],
      nurse: [["NurseID","INT","PK"],["FirstName","VARCHAR(50)"],["LastName","VARCHAR(50)"],["Gender","VARCHAR(10)"],["DateOfBirth","DATE"],["Phone","VARCHAR(20)"],["Email","VARCHAR(100)"],["Address","VARCHAR(200)"],["DepartmentID","INT","FK department"],["EmploymentDate","DATE"],["Salary","DECIMAL(15,2)"]],
      staff: [["StaffID","INT","PK"],["FirstName","VARCHAR(50)"],["LastName","VARCHAR(50)"],["Gender","VARCHAR(10)"],["DateOfBirth","DATE"],["Phone","VARCHAR(20)"],["Email","VARCHAR(100)"],["Address","VARCHAR(200)"],["Position","VARCHAR(100)"],["DepartmentID","INT","FK department"],["EmploymentDate","DATE"],["Salary","DECIMAL(15,2)"]],
      room: [["RoomID","INT","PK"],["RoomNumber","VARCHAR(10)"],["DepartmentID","INT","FK department"],["RoomType","VARCHAR(20)"],["BedCount","INT"]],
      bed: [["BedID","INT","PK"],["RoomID","INT","FK room"],["BedNumber","VARCHAR(10)"],["AvailabilityStatus","VARCHAR(20)"],["PatientID","INT","FK patient"]],
      appointment: [["AppointmentID","INT","PK"],["PatientID","INT","FK patient"],["DoctorID","INT","FK doctor"],["AppointmentDate","DATE"],["AppointmentTime","TIME"],["Reason","VARCHAR(200)"],["Notes","TEXT"],["Status","VARCHAR(20)"]],
      appointment_nurse: [["AppointmentID","INT","FK appointment"],["NurseID","INT","FK nurse"]],
      treatment: [["TreatmentID","INT","PK"],["PatientID","INT","FK patient"],["DoctorID","INT","FK doctor"],["TreatmentDate","DATE"],["TreatmentDescription","VARCHAR(200)"],["Notes","TEXT"]],
      billing: [["BillingID","INT","PK"],["PatientID","INT","FK patient"],["BillingDate","DATE"],["TotalAmount","DECIMAL(15,2)"],["PaidAmount","DECIMAL(15,2)"],["PaymentDueDate","DATE"],["PaymentStatus","VARCHAR(20)"],["InsuranceClaimed","INT"],["Notes","TEXT"]],
      medicine: [["MedicineID","INT","PK"],["MedicineName","VARCHAR(100)"],["Description","TEXT"],["Price","DECIMAL(10,2)"],["StockQuantity","INT"]],
      prescription: [["PrescriptionID","INT","PK"],["PatientID","INT","FK patient"],["DoctorID","INT","FK doctor"],["PrescriptionDate","DATE"],["Notes","TEXT"]],
      prescription_medicine: [["PrescriptionID","INT","FK prescription"],["MedicineID","INT","FK medicine"],["Dosage","VARCHAR(50)"],["Frequency","VARCHAR(50)"],["Duration","VARCHAR(50)"]]
    },
    gen(R) {
      const D = {}; const depts = ["Cardiology","Neurology","Orthopedics","Pediatrics","Oncology","General Medicine"];
      D.department = depts.map((n, i) => [i + 1, n, "Block " + "ABCDEF"[i], "080" + R.int(2000000, 9999999), null]);
      const sp = {Cardiology:"Cardiologist",Neurology:"Neurologist",Orthopedics:"Orthopedic Surgeon",Pediatrics:"Pediatrician",Oncology:"Oncologist","General Medicine":"Physician"};
      D.doctor = uniqNames(R, 10).map(([a, b], i) => { const d = R.int(1, 6); return [i + 1, a, b, R.pick(["Male","Female"]), R.date(1965, 1990), phone(R), mail(a, b, R, "hospital.org"), R.pick(CITY), sp[depts[d - 1]], d, R.date(2005, 2022), R.int(80, 250) * 1000]; });
      D.department.forEach(d => d[4] = R.pick(D.doctor.filter(x => x[9] === d[0]).map(x => x[0]).concat([R.int(1, 10)])));
      D.patient = uniqNames(R, 16).map(([a, b], i) => { const ad = R.date(2023, 2024); return [i + 1, a, b, R.pick(["Male","Female"]), R.date(1950, 2015), phone(R), mail(a, b, R), R.pick(CITY), R.pick(["Star Health","HDFC Ergo","ICICI Lombard","Niva Bupa", null]), R.pick(FN) + " " + b, phone(R), R.int(1, 10), ad, R.chance(0.7) ? ad.slice(0, 8) + String(Math.min(28, +ad.slice(8) + R.int(1, 9))).padStart(2, "0") : null]; });
      D.nurse = uniqNames(R, 8).map(([a, b], i) => [i + 1, a, b, R.pick(["Female","Male"]), R.date(1975, 2000), phone(R), mail(a, b, R, "hospital.org"), R.pick(CITY), R.int(1, 6), R.date(2010, 2023), R.int(30, 70) * 1000]);
      D.staff = uniqNames(R, 12).map(([a, b], i) => [i + 1, a, b, R.pick(["Male","Female"]), R.date(1970, 2001), phone(R), mail(a, b, R, "hospital.org"), R.pick(CITY), R.pick(["Receptionist","Lab Technician","Pharmacist","Administrator","Accountant","Security","Ward Manager"]), R.int(1, 6), R.date(2008, 2024), R.int(20, 95) * 1000]);
      const types = ["General","Private","ICU","Semi-Private","Emergency"];
      D.room = Array.from({length: 12}, (_, i) => [i + 1, "R" + (100 + i * 3), R.int(1, 6), R.pick(types), R.int(1, 6)]);
      D.bed = []; D.room.forEach(r => { for (let k = 1; k <= Math.min(r[4], 3); k++) { const occ = R.chance(0.5); D.bed.push([D.bed.length + 1, r[0], r[1] + "-" + k, occ ? "Occupied" : "Available", occ ? R.int(1, 16) : null]); } });
      D.appointment = Array.from({length: 20}, (_, i) => [i + 1, R.int(1, 16), R.int(1, 10), R.date(2024, 2024), R.time(9, 17), R.pick(["Routine checkup","Follow-up","Chest pain","Fever","Fracture review","Headache"]), R.pick(["", "Bring old reports", "Fasting required", null]), R.pick(["Scheduled","Completed","Cancelled"])]);
      D.appointment_nurse = D.appointment.filter(() => R.chance(0.6)).map(a => [a[0], R.int(1, 8)]);
      D.treatment = Array.from({length: 14}, (_, i) => [i + 1, R.int(1, 16), R.int(1, 10), R.date(2023, 2024), R.pick(["Physiotherapy","Angioplasty","MRI Scan","Chemotherapy","Plaster cast","Blood transfusion"]), null]);
      D.billing = Array.from({length: 24}, (_, i) => { const t = R.int(20, 900) * 50; const st = R.pick(["Paid","Unpaid","Partially Paid","Unpaid"]); return [i + 1, R.int(1, 16), R.date(2023, 2024), t, st === "Paid" ? t : st === "Unpaid" ? 0 : Math.round(t / 2), R.date(2024, 2025), st, R.int(0, 1), null]; });
      D.medicine = ["Paracetamol","Amoxicillin","Ibuprofen","Metformin","Atorvastatin","Cetirizine","Omeprazole","Azithromycin"].map((m, i) => [i + 1, m, m + " tablets", R.dec(5, 300), R.int(0, 500)]);
      D.prescription = Array.from({length: 12}, (_, i) => [i + 1, R.int(1, 16), R.int(1, 10), R.date(2023, 2024), null]);
      D.prescription_medicine = D.prescription.flatMap(p => R.sample([1,2,3,4,5,6,7,8], R.int(1, 3)).map(m => [p[0], m, R.pick(["250mg","500mg","10mg"]), R.pick(["Once a day","Twice a day","Thrice a day"]), R.int(3, 14) + " days"]));
      return D;
    }
  };

  /* ---------------------------------------------------------------- e-commerce */
  S.shop = {
    name: "Online Shopping",
    tables: {
      users: [["user_id","INT","PK"],["name","VARCHAR(100)"],["email","VARCHAR(100)"],["phone","VARCHAR(20)"],["address","VARCHAR(200)"],["created_at","DATE"]],
      products: [["product_id","INT","PK"],["name","VARCHAR(100)"],["category","VARCHAR(50)"],["price","DECIMAL(10,2)"],["stock","INT"]],
      orders: [["order_id","INT","PK"],["user_id","INT","FK users"],["order_date","DATE"],["order_status","VARCHAR(20)"],["payment_status","VARCHAR(20)"],["total_price","DECIMAL(10,2)"]],
      order_items: [["order_item_id","INT","PK"],["order_id","INT","FK orders"],["product_id","INT","FK products"],["quantity","INT"],["price","DECIMAL(10,2)"]],
      payments: [["payment_id","INT","PK"],["order_id","INT","FK orders"],["amount","DECIMAL(10,2)"],["payment_method","VARCHAR(30)"],["payment_status","VARCHAR(20)"],["payment_date","DATE"]],
      deliveries: [["delivery_id","INT","PK"],["order_id","INT","FK orders"],["delivery_status","VARCHAR(20)"],["delivery_time","DATETIME"],["delivery_fee","DECIMAL(10,2)"]],
      reviews: [["review_id","INT","PK"],["user_id","INT","FK users"],["product_id","INT","FK products"],["rating","INT"],["review_text","TEXT"],["review_date","DATE"]]
    },
    gen(R) {
      const D = {};
      const nm = uniqNames(R, 14);
      D.users = nm.map(([a, b], i) => [i + 1, a + " " + b, (i % 5 === 2 ? "admin." : "") + mail(a, b, R).replace(/^admin\./, ""), phone(R), R.pick(CITY), R.date(2019, 2024)]);
      if (!D.users.some(u => /^a/i.test(u[1]))) D.users[1][1] = "Arjun " + nm[1][1];
      const pr = [["Wireless Mouse","Electronics"],["Notebook","Stationery"],["Water Bottle","Kitchen"],["Earphones","Electronics"],["Desk Lamp","Home"],["Pen Set","Stationery"],["Backpack","Fashion"],["Coffee Mug","Kitchen"],["USB Cable","Electronics"],["T-Shirt","Fashion"]];
      D.products = pr.map(([n, c], i) => [i + 1, n, c, R.dec(2, 40), R.int(0, 200)]);
      D.orders = []; D.order_items = []; D.payments = []; D.deliveries = [];
      const buyers = R.sample(D.users.map(u => u[0]), 10);
      for (let i = 1; i <= 22; i++) {
        const st = R.pick(["confirmed","confirmed","pending","shipped","cancelled"]);
        const ps = st === "cancelled" ? R.pick(["failed","refunded"]) : R.pick(["paid","paid","pending"]);
        const items = R.sample(D.products, R.int(1, 3)); let tot = 0;
        items.forEach(p => { const q = R.int(1, 3); tot += q * p[3]; D.order_items.push([D.order_items.length + 1, i, p[0], q, p[3]]); });
        tot = Math.round(tot * 100) / 100;
        const od = R.date(2023, 2024);
        D.orders.push([i, R.pick(buyers), od, st, ps, tot]);
        D.payments.push([i, i, tot, R.pick(["credit card","debit card","UPI","net banking","cash on delivery"]), ps === "paid" ? "completed" : ps === "refunded" ? "refunded" : ps, od]);
        const ds = st === "cancelled" ? "failed" : R.pick(["delivered","delivered","in transit","failed","pending"]);
        D.deliveries.push([i, i, ds, od + " " + R.time(8, 21), R.pick([0, 2.5, 4.99, 5, 7.25])]);
      }
      D.reviews = Array.from({length: 18}, (_, i) => { const r = R.int(1, 5); return [i + 1, R.pick(buyers), R.int(1, 10), r === 4 && R.chance(0.4) ? 5 : r, R.pick(["Great product","Value for money","Not as described","Excellent quality","Average","Fast delivery"]), R.date(2023, 2024)]; });
      return D;
    }
  };

  /* ---------------------------------------------------------------- bank */
  S.bank = {
    name: "Banking",
    tables: {
      accounts: [["account_id","INT","PK"],["customer_name","VARCHAR(100)"],["account_type","VARCHAR(20)"],["balance","DECIMAL(12,2)"],["branch","VARCHAR(50)"]],
      transaction: [["transaction_id","INT","PK"],["account_id","INT","FK accounts"],["transaction_date","DATE"],["amount","DECIMAL(12,2)"],["transaction_type","VARCHAR(10)"],["mode","VARCHAR(20)"]]
    },
    gen(R) {
      const D = {};
      D.accounts = uniqNames(R, 8).map(([a, b], i) => [i + 1, a + " " + b, R.pick(["Savings","Current"]), R.dec(1000, 90000), R.pick(CITY)]);
      D.transaction = Array.from({length: 24}, (_, i) => [i + 1, R.int(1, 8), R.date(2023, 2024), R.int(10, 5000) * 5, R.pick(["credit","debit"]), R.pick(["UPI","NEFT","Cash","Cheque"])]);
      return D;
    }
  };

  /* ---------------------------------------------------------------- zoo */
  S.zoo = {
    name: "Zoo Management",
    tables: {
      enclosure: [["enclosure_id","INT","PK"],["name","VARCHAR(50)"],["type","VARCHAR(30)"],["capacity","INT"]],
      animal: [["animal_id","INT","PK"],["name","VARCHAR(50)"],["species","VARCHAR(50)"],["age","INT"],["enclosure_id","INT","FK enclosure"]],
      caretaker: [["caretaker_id","INT","PK"],["name","VARCHAR(50)"],["phone","VARCHAR(20)"],["enclosure_id","INT","FK enclosure"]],
      feeding_schedule: [["schedule_id","INT","PK"],["animal_id","INT","FK animal"],["food_item","VARCHAR(50)"],["quantity","INT"],["feeding_time","TIME"]],
      medical_record: [["record_id","INT","PK"],["animal_id","INT","FK animal"],["checkup_date","DATE"],["diagnosis","VARCHAR(100)"],["vet_name","VARCHAR(50)"]],
      visitor: [["visitor_id","INT","PK"],["name","VARCHAR(50)"],["ticket_type","VARCHAR(20)"],["visit_date","DATE"]],
      enclosure_visit: [["visit_id","INT","PK"],["visitor_id","INT","FK visitor"],["enclosure_id","INT","FK enclosure"],["visit_time","TIME"]]
    },
    gen(R) {
      const D = {};
      D.enclosure = [["Lion Kingdom","Savanna"],["Polar Point","Arctic"],["Reptile House","Tropical"],["Penguin Bay","Arctic"],["Elephant Valley","Savanna"],["Aqua World","Aquatic"],["Desert Dome","Desert"]].map((e, i) => [i + 1, e[0], e[1], R.int(5, 40)]);
      const an = [["Max","Lion"],["Milo","Polar Bear"],["Bella","Elephant"],["Mango","Parrot"],["Simba","Lion"],["Moti","Elephant"],["Coco","Crocodile"],["Pingu","Penguin"],["Rex","Python"],["Maya","Dolphin"],["Sandy","Camel"],["Misty","Seal"]];
      D.animal = an.map((a, i) => [i + 1, a[0], a[1], R.int(1, 25), R.int(1, 7)]);
      D.caretaker = uniqNames(R, 6).map(([a, b], i) => [i + 1, a + " " + b, phone(R), i + 1]);
      D.feeding_schedule = Array.from({length: 18}, (_, i) => [i + 1, R.int(1, 12), R.pick(["Meat","Fish","Hay","Fruits","Seeds","Vegetables"]), R.int(1, 12), R.time(6, 18)]);
      D.medical_record = Array.from({length: 8}, (_, i) => [i + 1, R.int(1, 12), R.date(2023, 2024), R.pick(["Healthy","Minor injury","Infection","Dental check"]), "Dr. " + R.pick(LN)]);
      D.visitor = uniqNames(R, 12).map(([a, b], i) => [i + 1, a + " " + b, R.pick(["Adult","Child","Senior","Student"]), R.date(2024, 2024)]);
      D.enclosure_visit = Array.from({length: 26}, (_, i) => [i + 1, R.int(1, 12), R.int(1, 7), R.time(9, 17)]);
      return D;
    }
  };

  /* ---------------------------------------------------------------- TV / broadcast */
  S.tv = {
    name: "TV Broadcasting",
    tables: {
      channel: [["channelid","INT","PK"],["channelname","VARCHAR(50)"],["language","VARCHAR(20)"],["launch_year","INT"]],
      category: [["categoryid","INT","PK"],["categoryname","VARCHAR(50)"]],
      programme: [["programmeid","INT","PK"],["programme_name","VARCHAR(100)"],["channelid","INT","FK channel"],["categoryid","INT","FK category"],["start_time","TIME"],["duration_mins","INT"]],
      viewership: [["view_id","INT","PK"],["programmeid","INT","FK programme"],["viewer_id","INT"],["watch_date","DATE"]],
      movielicense: [["licenseid","INT","PK"],["channelid","INT","FK channel"],["rightstype","VARCHAR(20)"],["start_date","DATE"],["end_date","DATE"]],
      movie: [["movieid","INT","PK"],["moviename","VARCHAR(100)"],["language","VARCHAR(20)"],["duration_mins","INT"],["description","VARCHAR(255)"],["licenseid","INT","FK movielicense"]],
      shows: [["show_id","INT","PK"],["title","VARCHAR(100)"],["description","VARCHAR(255)"],["genre","VARCHAR(30)"],["channelid","INT","FK channel"],["scheduled_date","DATE"]]
    },
    gen(R) {
      const D = {};
      D.channel = [["Star Plus","Hindi"],["Sony Max","Hindi"],["Discovery","English"],["Cartoon Network","English"],["Zee Cinema","Hindi"],["HBO","English"],["Sun TV","Tamil"],["National Geographic Wild","English"],["Pogo","English"]].map((c, i) => [i + 1, c[0], c[1], R.int(1990, 2015)]);
      D.category = ["Entertainment","News","Movies","Music","Kids","Sports","Documentary","Lifestyle"].map((c, i) => [i + 1, c]);
      const pn = ["Morning Masala","Prime News","Chhota Fun","Cricket Live","Wild Planet","Comedy Nights","Music Mania","Kitchen Stars","Dance Fever","Tech Today","Ocean Life","Bollywood Beats","Laugh Riot","Quiz Time"];
      D.programme = pn.map((p, i) => [i + 1, p, R.int(1, 9), R.chance(0.35) ? 1 : R.int(1, 8), R.time(6, 23).slice(0, 6) + "00", R.pick([30, 45, 60, 90])]);
      D.viewership = Array.from({length: 30}, (_, i) => [i + 1, R.int(1, 14), R.int(100, 160), R.date(2024, 2024)]);
      D.movielicense = Array.from({length: 10}, (_, i) => [i + 1, R.int(1, 9), R.pick(["Free","Paid","Exclusive","Free"]), R.date(2022, 2023), R.date(2024, 2026)]);
      const mv = [["Titanic","English","An epic romance aboard a doomed ship"],["Lagaan","Hindi","A village bets on a cricket match"],["Inception","English","A thief who steals secrets through dreams"],["3 Idiots","Hindi","Three friends question the education system"],["Jailer","Tamil","A retired jailer goes after a gang"],["Avatar","English","A marine on an alien world"],["Dangal","Hindi","A father trains his daughters to wrestle"],["Interstellar","English","Explorers travel through a wormhole"],["Up","English","A balloon adventure to South America"],["Vikram","Tamil","A black ops squad hunts masked killers"],["Swades","Hindi","An NRI returns to his village"]];
      D.movie = mv.map((m, i) => [i + 1, m[0], m[1], R.int(90, 190), m[2], R.int(1, 10)]);
      const sh = [["Doraemon","A robotic cat helps a boy","kids"],["Shinchan","A naughty five year old","Kids"],["MasterChef India","Home cooks compete","Reality"],["Taarak Mehta","Life in a housing society","Comedy"],["Motu Patlu","Two friends in Furfuri Nagar","kids"],["Crime Patrol","Real crime stories","Crime"],["Roadies","Adventure reality show","Reality"],["Oggy","A cat and three cockroaches","Kids"],["The Office","A mockumentary on office life","Comedy"]];
      D.shows = sh.map((s, i) => [i + 1, s[0], s[1], s[2], R.int(1, 9), R.date(2022, 2024)]);
      return D;
    }
  };

  /* ---------------------------------------------------------------- airline */
  S.airline = {
    name: "Airline",
    tables: {
      flight: [["flight_id","INT","PK"],["flight_from","VARCHAR(50)"],["flight_to","VARCHAR(50)"],["departure_date","DATE"],["departure_time","TIME"],["arrival_time","TIME"],["aircraft","VARCHAR(30)"]],
      passenger: [["passenger_id","INT","PK"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["contact","VARCHAR(20)"],["nationality","VARCHAR(30)"]],
      boardingpass: [["boardingpass_id","INT","PK"],["flight_id","INT","FK flight"],["passenger_id","INT","FK passenger"],["gate","VARCHAR(5)"],["baggage","INT"],["meal","VARCHAR(20)"]]
    },
    gen(R) {
      const D = {};
      D.flight = Array.from({length: 10}, (_, i) => { const a = R.sample(CITY, 2); return [i + 1, a[0], a[1], `2024-02-${String(R.int(1, 12)).padStart(2, "0")}`, R.time(0, 23).slice(0, 6) + "00", R.time(0, 23).slice(0, 6) + "00", R.pick(["A320","B737","ATR 72","A321"])]; });
      D.passenger = uniqNames(R, 16).map(([a, b], i) => [i + 1, a, b, phone(R), R.pick(["Indian","Indian","American","British"])]);
      D.boardingpass = Array.from({length: 22}, (_, i) => [i + 1, R.chance(0.3) ? 5 : R.int(1, 10), R.int(1, 16), R.pick(["A1","A2","B4","C3","D7"]), R.int(0, 30), R.pick(["Vegetarian","Non-Vegetarian","Gluten-free","Vegan","Gluten-free"])]);
      return D;
    }
  };

  /* ---------------------------------------------------------------- gym */
  S.gym = {
    name: "Gym Management",
    tables: {
      members: [["member_id","INT","PK"],["name","VARCHAR(100)"],["join_date","DATE"],["membership_type","VARCHAR(20)"]],
      trainers: [["trainer_id","INT","PK"],["name","VARCHAR(100)"],["specialty","VARCHAR(100)"],["experience_years","INT"]],
      equipment: [["equipment_id","INT","PK"],["name","VARCHAR(100)"],["status","VARCHAR(30)"],["purchase_date","DATE"]],
      diet_plan: [["planid","INT","PK"],["member_id","INT","FK members"],["trainer_id","INT","FK trainers"],["daily_calorie_limit","INT"],["start_date","DATE"],["end_date","DATE"],["notes","VARCHAR(200)"]]
    },
    gen(R) {
      const D = {};
      D.members = uniqNames(R, 10).map(([a, b], i) => [i + 1, a + " " + b, R.date(2022, 2024), R.pick(["Monthly","Quarterly","Annual"])]);
      D.trainers = uniqNames(R, 8).map(([a, b], i) => [i + 1, a + " " + b, R.pick(["Strength Training","Yoga","Cardio","Strength and Conditioning","Zumba","CrossFit","Powerlifting / Strength"]), R.int(1, 15)]);
      D.equipment = ["Treadmill","Bench Press","Rowing Machine","Dumbbell Set","Cross Trainer","Leg Press","Cable Machine","Spin Bike","Smith Machine","Kettlebells"].map((e, i) => [i + 1, e, R.pick(["Operational","Operational","Under Maintenance","Out of Order"]), R.date(2018, 2024)]);
      D.diet_plan = Array.from({length: 10}, (_, i) => { const s = R.date(2024, 2024); const e = new Date(Date.parse(s) + R.int(14, 120) * 864e5).toISOString().slice(0, 10); return [i + 1, R.int(1, 10), R.int(1, 8), R.pick([1500, 1800, 1900, 2000, 2200, 2500]), s, e, R.pick(["High protein","Low carb","Keto friendly","Balanced diet","No sugar"])]; });
      return D;
    }
  };

  /* ---------------------------------------------------------------- university */
  S.college = {
    name: "University",
    tables: {
      instructors: [["instructor_id","INT","PK"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["email","VARCHAR(100)"],["hire_date","DATE"]],
      courses: [["course_id","INT","PK"],["course_name","VARCHAR(100)"],["instructor_id","INT","FK instructors"],["term","VARCHAR(5)"],["credits","INT"]],
      students: [["student_id","INT","PK"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["email","VARCHAR(100)"],["enrollment_year","INT"]],
      enrollments: [["enrollment_id","INT","PK"],["student_id","INT","FK students"],["course_id","INT","FK courses"],["midterm_grade","VARCHAR(2)"],["final_grade","VARCHAR(2)"]],
      instructor_schedule: [["schedule_id","INT","PK"],["instructor_id","INT","FK instructors"],["day_of_week","VARCHAR(10)"],["start_time","TIME"],["end_time","TIME"]]
    },
    gen(R) {
      const D = {};
      D.instructors = uniqNames(R, 6).map(([a, b], i) => [i + 1, a, b, mail(a, b, R, "univ.edu"), R.date(2010, 2022)]);
      const cn = ["Data Structures","Database Systems","Operating Systems","Computer Networks","Java Programming","Python Basics","Web Development","Machine Learning","Cloud Computing","Discrete Maths","Software Engineering","Compiler Design"];
      D.courses = cn.map((c, i) => [i + 1, c, i < 6 ? i + 1 : R.int(1, 6), R.pick(["1","2","2","3"]), R.int(2, 4)]);
      D.students = uniqNames(R, 14).map(([a, b], i) => [i + 1, a, b, mail(a, b, R, "student.univ.edu"), R.int(2021, 2024)]);
      D.enrollments = []; D.students.forEach(s => R.sample(D.courses, R.int(1, 3)).forEach(c => D.enrollments.push([D.enrollments.length + 1, s[0], c[0], R.pick(["A","B","C","A","D"]), R.pick(["A","B","C","F"])])));
      D.instructor_schedule = []; D.instructors.forEach(t => R.sample(["Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"], R.int(2, 5)).forEach(d => D.instructor_schedule.push([D.instructor_schedule.length + 1, t[0], d, "09:00:00", R.pick(["13:00:00","16:00:00"])])));
      return D;
    }
  };

  /* ---------------------------------------------------------------- retail store */
  S.retail = {
    name: "Retail Store",
    tables: {
      staffs: [["staff_id","INT","PK"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["position","VARCHAR(50)"],["hire_date","DATE"]],
      customers: [["customer_id","INT","PK"],["name","VARCHAR(100)"],["city","VARCHAR(50)"]],
      orders: [["order_id","INT","PK"],["customer_id","INT","FK customers"],["staff_id","INT","FK staffs"],["order_date","DATE"],["total_amount","DECIMAL(10,2)"],["status","VARCHAR(20)"]]
    },
    gen(R) {
      const D = {};
      D.staffs = uniqNames(R, 6).map(([a, b], i) => [i + 1, a, b, R.pick(["Sales Associate","Cashier","Store Manager","Sales Executive"]), R.date(2015, 2023)]);
      D.customers = uniqNames(R, 8).map(([a, b], i) => [i + 1, a + " " + b, R.pick(CITY)]);
      D.orders = Array.from({length: 22}, (_, i) => [i + 1, R.int(1, 8), R.int(1, 6), R.date(2024, 2024), R.dec(150, 4000), R.pick(["Completed","Completed","Pending","Cancelled"])]);
      return D;
    }
  };

  /* ---------------------------------------------------------------- cricket league */
  S.cricket = {
    name: "Cricket League & Ticket Booking",
    tables: {
      teams: [["team_id","INT","PK"],["team_name","VARCHAR(50)"],["coach_name","VARCHAR(50)"],["home_city","VARCHAR(50)"]],
      players: [["player_id","INT","PK"],["player_name","VARCHAR(100)"],["age","INT"],["country","VARCHAR(30)"],["role","VARCHAR(20)"],["team_id","INT","FK teams"]],
      stadiums: [["stadium_id","INT","PK"],["stadium_name","VARCHAR(100)"],["city","VARCHAR(50)"],["capacity","INT"]],
      seats: [["seat_id","INT","PK"],["stadium_id","INT","FK stadiums"],["seat_number","VARCHAR(10)"],["category","VARCHAR(20)"],["price","DECIMAL(10,2)"]],
      matches: [["match_id","INT","PK"],["team1_id","INT","FK teams"],["team2_id","INT","FK teams"],["stadium_id","INT","FK stadiums"],["match_date","DATE"]],
      users: [["user_id","INT","PK"],["name","VARCHAR(100)"],["email","VARCHAR(100)"]],
      bookings: [["booking_id","INT","PK"],["user_id","INT","FK users"],["match_id","INT","FK matches"],["seat_id","INT","FK seats"],["booking_date","DATE"]]
    },
    gen(R) {
      const D = {};
      D.teams = [["Chennai Champions","Chennai"],["Kolkata Knights","Kolkata"],["Mumbai Mavericks","Mumbai"],["Delhi Dynamos","Delhi"],["Bangalore Blasters","Bangalore"]].map((t, i) => [i + 1, t[0], R.pick(FN) + " " + R.pick(LN), t[1]]);
      D.players = uniqNames(R, 22).map(([a, b], i) => [i + 1, a + " " + b, R.int(19, 38), R.pick(["India","India","India","Australia","England","South Africa","New Zealand"]), R.pick(["Batsman","Bowler","All-rounder","Wicket-keeper"]), i < 10 ? (i % 5) + 1 : R.int(1, 5)]);
      D.players[1][2] = R.int(31, 36); D.players[1][3] = "India";
      D.stadiums = [["Eden Gardens","Kolkata"],["Chepauk Stadium","Chennai"],["Wankhede Stadium","Mumbai"],["Chinnaswamy Stadium","Bangalore"]].map((s, i) => [i + 1, s[0], s[1], R.int(30, 68) * 1000]);
      D.seats = []; D.stadiums.forEach(s => R.sample(["A1","A2","A3","B1","B2","B5","C4","C7","D2","VIP1"], 5).forEach(n => { const c = /VIP/.test(n) ? "VIP" : R.pick(["Premium","Standard","Standard"]); D.seats.push([D.seats.length + 1, s[0], n, c, c === "VIP" ? 9000 : c === "Premium" ? R.int(30, 60) * 100 : R.int(5, 20) * 100]); }));
      D.matches = Array.from({length: 6}, (_, i) => { const t = R.sample([1,2,3,4,5], 2); return [i + 1, t[0], t[1], R.int(1, 4), R.date(2024, 2024)]; });
      D.users = uniqNames(R, 8).map(([a, b], i) => [i + 1, a + " " + b, mail(a, b, R)]);
      D.bookings = Array.from({length: 12}, (_, i) => [i + 1, R.int(1, 8), R.int(1, 6), R.int(1, D.seats.length), R.date(2024, 2024)]);
      return D;
    }
  };

  /* ---------------------------------------------------------------- ride booking */
  S.ride = {
    name: "Ride Booking",
    tables: {
      users: [["user_id","INT","PK"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["email","VARCHAR(100)"],["phone_number","VARCHAR(20)"],["registration_date","DATE"]],
      vehicles: [["vehicle_id","INT","PK"],["model","VARCHAR(50)"],["plate_number","VARCHAR(20)"],["status","VARCHAR(30)"],["capacity","INT"]],
      drivers: [["driver_id","INT","PK"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["license_number","VARCHAR(20)"],["phone","VARCHAR(20)"],["rating","DECIMAL(3,2)"],["vehicle_id","INT","FK vehicles"]],
      bookings: [["booking_id","INT","PK"],["user_id","INT","FK users"],["driver_id","INT","FK drivers"],["booking_time","DATETIME"],["pickup_location","VARCHAR(100)"],["dropoff_location","VARCHAR(100)"],["status","VARCHAR(20)"]],
      trips: [["trip_id","INT","PK"],["booking_id","INT","FK bookings"],["distance_travelled","DECIMAL(5,2)"],["fare","DECIMAL(8,2)"],["ride_rating","DECIMAL(2,1)"],["start_time","DATETIME"],["end_time","DATETIME"]],
      payments: [["payment_id","INT","PK"],["booking_id","INT","FK bookings"],["amount","DECIMAL(8,2)"],["payment_method","VARCHAR(20)"],["payment_date","DATE"]],
      support_tickets: [["ticket_id","INT","PK"],["user_id","INT","FK users"],["issue","VARCHAR(200)"],["status","VARCHAR(20)"],["created_at","DATETIME"]]
    },
    gen(R) {
      const D = {};
      D.users = uniqNames(R, 14).map(([a, b], i) => [i + 1, a, b, mail(a, b, R), R.chance(0.25) ? "9" + R.int(10000000, 99999999) + "29" : phone(R), R.date(2022, 2024)]);
      const models = ["Swift Dzire","Toyota Etios","Honda City","Hyundai Aura","Maruti Ertiga","Tata Nexon EV"];
      D.vehicles = Array.from({length: 10}, (_, i) => [i + 1, R.pick(models), `KA0${R.int(1, 9)}AB${R.int(100, 999)}${R.chance(0.35) ? 0 : R.int(1, 9)}`, R.pick(["Available","In Use","In Use","Under Maintenance"]), R.pick([4, 4, 6])]);
      D.drivers = uniqNames(R, 10).map(([a, b], i) => [i + 1, a, b, "DL" + R.int(1000000, 9999999), phone(R), i === 2 ? 4.85 : R.dec(3.8, 5.0), i + 1]);
      const places = ["MG Road","Airport","Railway Station","Whitefield","Koramangala","Electronic City","Indiranagar","Hebbal"];
      D.bookings = Array.from({length: 20}, (_, i) => { const p = R.sample(places, 2); return [i + 1, R.int(1, 14), R.int(1, 10), R.date(2024, 2024) + " " + R.time(7, 22), p[0], p[1], R.pick(["Completed","Completed","Cancelled","Ongoing"])]; });
      D.trips = D.bookings.filter(b => b[6] !== "Cancelled").map((b, i) => { const d = i % 4 === 1 ? R.dec(5.2, 7.8) : R.dec(1.5, 15); return [i + 1, b[0], d, Math.round(d * 18 * 100) / 100, R.dec(3, 5, 1), b[3], b[3]]; });
      D.payments = D.trips.map((t, i) => [i + 1, t[1], t[3], R.pick(["UPI","Cash","Card","Wallet"]), t[5].slice(0, 10)]);
      D.support_tickets = Array.from({length: 9}, (_, i) => [i + 1, R.int(1, 14), R.pick(["Driver was late","Overcharged","Lost item","App crashed","Payment failed"]), R.pick(["Open","Closed","In Progress","Open"]), R.date(2024, 2024) + " " + R.time()]);
      return D;
    }
  };

  /* ---------------------------------------------------------------- music */
  S.music = {
    name: "Music Streaming",
    tables: {
      artists: [["artist_id","INT","PK"],["artist_name","VARCHAR(100)"],["country","VARCHAR(30)"]],
      labels: [["label_id","INT","PK"],["name","VARCHAR(100)"],["country","VARCHAR(30)"]],
      genres: [["genre_id","INT","PK"],["genre_name","VARCHAR(50)"]],
      albums: [["album_id","INT","PK"],["title","VARCHAR(100)"],["artist_id","INT","FK artists"],["label_id","INT","FK labels"],["genre_id","INT","FK genres"],["release_date","DATE"]],
      tracks: [["track_id","INT","PK"],["album_id","INT","FK albums"],["track_num","INT"],["title","VARCHAR(100)"],["duration_sec","INT"],["genre_id","INT","FK genres"]],
      users: [["user_id","INT","PK"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["email","VARCHAR(100)"]],
      album_ratings: [["rating_id","INT","PK"],["user_id","INT","FK users"],["album_id","INT","FK albums"],["rating","INT"],["a_comment","VARCHAR(200)"]],
      track_ratings: [["rating_id","INT","PK"],["user_id","INT","FK users"],["album_id","INT","FK albums"],["track_num","INT"],["rating","INT"]]
    },
    gen(R) {
      const D = {};
      D.artists = ["Arijit Singh","A. R. Rahman","Taylor Swift","Coldplay","Shreya Ghoshal","Ed Sheeran","Prateek Kuhad"].map((a, i) => [i + 1, a, i % 3 === 2 ? "USA" : "India"]);
      D.labels = ["T-Series","Sony Music Records","Universal Records","Saregama","Blue Note Records","Zee Music Company"].map((l, i) => [i + 1, l, R.pick(["India","USA","UK"])]);
      D.genres = ["Pop","Rock","Classical","Bollywood","Indie","Jazz","Hip Hop"].map((g, i) => [i + 1, g]);
      const at = ["Midnight Echoes","Desert Rose","City Lights","Monsoon Tales","Paper Planes","Golden Hour","Neon Dreams","Silent Waves","Wildflower","Electric Soul"];
      D.albums = at.map((t, i) => [i + 1, t, R.int(1, 7), R.int(1, 6), R.int(1, 7), R.date(2018, 2023).replace(/^20(18|19|21)/, m => R.chance(0.4) ? "2020" : m)]);
      D.tracks = []; D.albums.forEach(a => { const n = R.int(2, 5); for (let k = 1; k <= n; k++) D.tracks.push([D.tracks.length + 1, a[0], k, a[1].split(" ")[0] + " Song " + k, R.int(150, 320), R.chance(0.7) ? a[4] : R.int(1, 7)]); });
      D.users = uniqNames(R, 9).map(([a, b], i) => [i + 1, a, b, mail(a, b, R)]);
      D.album_ratings = Array.from({length: 16}, (_, i) => [i + 1, R.int(1, 9), R.int(1, 10), i === 3 ? 5 : R.int(1, 5), R.pick(["Loved it","Masterpiece","Too slow","Good vibes","Overrated","Classic"])]);
      D.track_ratings = Array.from({length: 22}, (_, i) => { const ar = R.chance(0.4) ? R.pick(D.album_ratings) : null; const al = ar ? ar[2] : R.int(1, 10); const tn = R.pick(D.tracks.filter(t => t[1] === al))[2]; return [i + 1, ar ? ar[1] : R.int(1, 9), al, tn, ar && R.chance(0.6) ? ar[3] : R.int(1, 5)]; });
      return D;
    }
  };

  /* ---------------------------------------------------------------- social / messaging */
  S.social = {
    name: "Social Network & Messaging",
    tables: {
      users: [["user_id","INT","PK"],["username","VARCHAR(50)"],["first_name","VARCHAR(50)"],["last_name","VARCHAR(50)"],["email","VARCHAR(100)"],["phone","VARCHAR(20)"],["contact_number","VARCHAR(20)"],["birth_date","DATE"],["job_title","VARCHAR(50)"]],
      contacts: [["contact_id","INT","PK"],["user_id","INT","FK users"],["contact_user_id","INT","FK users"],["added_on","DATE"]],
      follows: [["follower_id","INT","FK users"],["following_id","INT","FK users"],["follow_date","DATE"]],
      messages: [["message_id","INT","PK"],["sender_id","INT","FK users"],["recipient_id","INT","FK users"],["content","VARCHAR(255)"],["sent_at","DATETIME"]]
    },
    gen(R) {
      const D = {};
      const jobs = ["Software Engineer","Teacher","Mechanical Engineer","Doctor","Designer","Engineer","Accountant","Civil Engineer","Lawyer","Data Analyst"];
      D.users = uniqNames(R, 14).map(([a, b], i) => [i + 1, (a + "_" + b.slice(0, 3)).toLowerCase() + R.int(1, 99), a, b, (R.chance(0.3) ? b + "son" : a + "." + b).toLowerCase() + "@mail.com", R.chance(0.3) ? "98" + R.int(100000, 999999) + "29" : phone(R), R.pick(["91","44","61","1"]) + R.int(1000000000, 9999999999), R.date(1975, 2002).replace(/-(\d\d)-/, m => R.chance(0.35) ? "-11-" : m), R.pick(jobs)]);
      D.contacts = Array.from({length: 18}, (_, i) => { const a = R.int(1, 14); let b = R.int(1, 14); if (b === a) b = a % 14 + 1; return [i + 1, a, b, R.date(2022, 2024)]; });
      const fset = new Set(); D.follows = [];
      const heavy = R.sample([...Array(14).keys()].map(x => x + 1), 3);
      heavy.forEach(h => R.sample([...Array(14).keys()].map(x => x + 1).filter(x => x !== h), R.int(4, 7)).forEach(t => { fset.add(h + "-" + t); D.follows.push([h, t, R.date(2023, 2024)]); }));
      while (D.follows.length < 34) { const a = R.int(1, 14), b = R.int(1, 14); if (a !== b && !fset.has(a + "-" + b)) { fset.add(a + "-" + b); D.follows.push([a, b, R.date(2023, 2024)]); } }
      const texts = ["Hello, how are you?","See you tomorrow","Hello there!","Meeting at 5 PM","Did you get the file?","Say hello to everyone","Happy birthday!","Call me when free","Hello! Long time no see","Thanks a lot"];
      D.messages = Array.from({length: 20}, (_, i) => { const a = R.int(1, 14); let b = R.int(1, 14); if (b === a) b = a % 14 + 1; return [i + 1, a, b, R.pick(texts), R.date(2024, 2024) + " " + R.time()]; });
      return D;
    }
  };

  /* ---------------------------------------------------------------- employees */
  S.company = {
    name: "Company Payroll",
    tables: {
      department: [["deptid","INT","PK"],["deptname","VARCHAR(50)"],["location","VARCHAR(50)"]],
      employee: [["empid","INT","PK"],["empname","VARCHAR(100)"],["deptid","INT","FK department"],["designation","VARCHAR(50)"],["hire_date","DATE"]],
      salary: [["empid","INT","FK employee"],["basic_pay","DECIMAL(10,2)"],["house_rent_allowance","DECIMAL(10,2)"],["dearness_allowance","DECIMAL(10,2)"]]
    },
    gen(R) {
      const D = {};
      D.department = ["Development","Testing","HR","Finance","Support","Sales"].map((d, i) => [i + 1, d, R.pick(["BANGALORE","COCHIN","CHENNAI","PUNE","HYDERABAD"])]);
      D.employee = uniqNames(R, 14).map(([a, b], i) => [i + 1001, a + " " + b, R.int(1, 6), R.pick(["Analyst","Engineer","Manager","Associate"]), R.date(2012, 2024)]);
      D.salary = D.employee.map(e => { const b = R.int(20, 90) * 1000; return [e[0], b, Math.round(b * 0.4), Math.round(b * 0.1)]; });
      return D;
    }
  };

  function ddl(schema) {
    return Object.entries(schema.tables).map(([t, cols]) => {
      const defs = cols.map(([n, ty, k]) => `"${n}" ${ty}${/CHAR|TEXT/.test(ty) ? " COLLATE NOCASE" : ""}${k === "PK" ? " PRIMARY KEY" : ""}`);
      return `CREATE TABLE "${t}" (${defs.join(", ")});`;
    }).join("\n");
  }
  function build(db, schemaId, seed) {
    const sc = S[schemaId]; const data = sc.gen(rng(seed * 7919 + schemaId.length * 31));
    db.exec(ddl(sc));
    for (const [t, rows] of Object.entries(data)) {
      const n = sc.tables[t].length;
      const st = db.prepare(`INSERT INTO "${t}" VALUES (${Array(n).fill("?").join(",")})`);
      rows.forEach(r => st.run(r.slice(0, n)));
      st.free();
    }
  }
  const API = {SCHEMAS: S, build, ddl, rng};
  if (typeof module !== "undefined") module.exports = API; else root.SQLSchemas = API;
})(this);
