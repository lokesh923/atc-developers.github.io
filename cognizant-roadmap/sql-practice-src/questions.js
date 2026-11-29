/* SQL question bank: statement, required columns, schema, reference query (MySQL syntax)
   and the ORDER BY the answer must follow (column index, direction). */
(function (root) {
  const Q = [];
  const q = (key, set, schema, text, cols, ref, order, note, completed) => Q.push({key, set, schema, text, cols, ref, order: order || null, note: note || "", completed: !!completed});

  /* ============================================================ SET 1 */
  q("1S01", "Set 1", "bank", "The average amount of all the transactions that were done through credit.", ["AVERAGE_CREDIT_AMOUNT"],
    "SELECT AVG(amount) AS AVERAGE_CREDIT_AMOUNT FROM `transaction` WHERE transaction_type = 'credit'");
  q("1S02", "Set 1", "zoo", "The Enclosure Name and Total_Visitors of each enclosure, ordered by total_visitors in descending order.", ["ENCLOSURE_NAME", "TOTAL_VISITORS"],
    "SELECT e.name AS ENCLOSURE_NAME, COUNT(v.visit_id) AS TOTAL_VISITORS FROM enclosure e JOIN enclosure_visit v ON e.enclosure_id = v.enclosure_id GROUP BY e.enclosure_id, e.name ORDER BY TOTAL_VISITORS DESC", [[1, "desc"]],
    "Count every visit in enclosure_visit. Show only enclosures that have at least one visit.");
  q("1S03", "Set 1", "shop", "The number of years (use alias YEARS) in which the users were created.", ["YEARS"],
    "SELECT COUNT(DISTINCT YEAR(created_at)) AS YEARS FROM users", null, "Count the distinct years of created_at.");
  q("1S04", "Set 1", "shop", "The names and phone numbers of all users whose name starts with 'A'.", ["NAME", "PHONE"],
    "SELECT name AS NAME, phone AS PHONE FROM users WHERE name LIKE 'A%'");
  q("1S05", "Set 1", "tv", "Count the number of shows (use alias NUMBER_OF_SHOWS) scheduled after 1st February 2023.", ["NUMBER_OF_SHOWS"],
    "SELECT COUNT(*) AS NUMBER_OF_SHOWS FROM shows WHERE scheduled_date > '2023-02-01'");
  q("1S06", "Set 1", "airline", "The first name, last name and contact information of all passengers who have a boarding pass for flight ID 5 and have a 'Gluten-free' meal preference.", ["FIRST_NAME", "LAST_NAME", "CONTACT"],
    "SELECT p.first_name AS FIRST_NAME, p.last_name AS LAST_NAME, p.contact AS CONTACT FROM passenger p JOIN boardingpass b ON p.passenger_id = b.passenger_id WHERE b.flight_id = 5 AND b.meal = 'Gluten-free'");
  q("1S07", "Set 1", "shop", "Users name and the total amount they've spent, ordered by amount descending.", ["NAME", "TOTAL_SPENT"],
    "SELECT u.name AS NAME, SUM(o.total_price) AS TOTAL_SPENT FROM users u JOIN orders o ON u.user_id = o.user_id GROUP BY u.user_id, u.name ORDER BY TOTAL_SPENT DESC", [[1, "desc"]],
    "Total spent = sum of total_price of all orders of the user. Show only users who placed at least one order.");
  q("1S08", "Set 1", "zoo", "The animal name and food item of all animals that have a feeding schedule with quantity greater than 5 and the name of the animal starts with 'M'.", ["ANIMAL_NAME", "FOOD_ITEM"],
    "SELECT a.name AS ANIMAL_NAME, f.food_item AS FOOD_ITEM FROM animal a JOIN feeding_schedule f ON a.animal_id = f.animal_id WHERE f.quantity > 5 AND a.name LIKE 'M%'");
  q("1S09", "Set 1", "gym", "The count of total equipment items that are currently operational in the gym.", ["OPERATIONAL_EQUIPMENT"],
    "SELECT COUNT(*) AS OPERATIONAL_EQUIPMENT FROM equipment WHERE status = 'Operational'");
  q("1S10", "Set 1", "gym", "The number of trainers who have 'Strength' in their specialty.", ["STRENGTH_TRAINERS"],
    "SELECT COUNT(*) AS STRENGTH_TRAINERS FROM trainers WHERE specialty LIKE '%Strength%'");
  q("1S11", "Set 1", "shop", "Each customer's name and email along with the number of delivered orders they've received (delivered_count) and the total delivery fees they've paid (total_delivery_fee, rounded to two decimal places). Only include customers with at least one delivered order. Order the results by delivered_count descending.", ["NAME", "EMAIL", "DELIVERED_COUNT", "TOTAL_DELIVERY_FEE"],
    "SELECT u.name AS NAME, u.email AS EMAIL, COUNT(*) AS DELIVERED_COUNT, ROUND(SUM(d.delivery_fee), 2) AS TOTAL_DELIVERY_FEE FROM users u JOIN orders o ON u.user_id = o.user_id JOIN deliveries d ON o.order_id = d.order_id WHERE d.delivery_status = 'delivered' GROUP BY u.user_id, u.name, u.email ORDER BY DELIVERED_COUNT DESC", [[2, "desc"]],
    "Use only deliveries with delivery_status = 'delivered' for both the count and the fee total.");
  q("1S12", "Set 1", "tv", "The channel name along with the total number of programs it broadcasts.", ["CHANNELNAME", "TOTAL_PROGRAMS"],
    "SELECT c.channelname AS CHANNELNAME, COUNT(p.programmeid) AS TOTAL_PROGRAMS FROM channel c JOIN programme p ON c.channelid = p.channelid GROUP BY c.channelid, c.channelname", null,
    "Show only channels that broadcast at least one programme.");
  q("1S13", "Set 1", "hospital", "The first name (use alias Staff First Name), position and salary of staff members where salary is greater than 50000.", ["STAFF FIRST NAME", "POSITION", "SALARY"],
    "SELECT FirstName AS `Staff First Name`, Position AS POSITION, Salary AS SALARY FROM staff WHERE Salary > 50000");
  q("1S14", "Set 1", "shop", "Each customer's name and email along with the total number of orders they've placed (order_count) and the total number of reviews they've written (review_count). Order the results by name in alphabetical order. If a user did not give any review, the review count will be 0.", ["CUSTOMER_NAME", "EMAIL", "ORDER_COUNT", "REVIEW_COUNT"],
    "SELECT u.name AS CUSTOMER_NAME, u.email AS EMAIL, (SELECT COUNT(*) FROM orders o WHERE o.user_id = u.user_id) AS ORDER_COUNT, (SELECT COUNT(*) FROM reviews r WHERE r.user_id = u.user_id) AS REVIEW_COUNT FROM users u ORDER BY u.name", [[0, "asc"]],
    "Include every user. A user with no orders has order_count 0. Be careful: joining orders and reviews together multiplies the counts.");
  q("1S15", "Set 1", "shop", "User's name and email along with the total amount they have paid in completed payments (total_paid). Only include users with at least one completed payment. Order the results by total_paid descending.", ["NAME", "EMAIL", "TOTAL_PAID"],
    "SELECT u.name AS NAME, u.email AS EMAIL, SUM(p.amount) AS TOTAL_PAID FROM users u JOIN orders o ON u.user_id = o.user_id JOIN payments p ON o.order_id = p.order_id WHERE p.payment_status = 'completed' GROUP BY u.user_id, u.name, u.email ORDER BY TOTAL_PAID DESC", [[2, "desc"]]);
  q("1S16", "Set 1", "gym", "Plan id, notes and duration in days of diet plans which have a daily calorie limit less than 2000.", ["PLANID", "NOTES", "DURATION_IN_DAYS"],
    "SELECT planid AS PLANID, notes AS NOTES, DATEDIFF(end_date, start_date) AS DURATION_IN_DAYS FROM diet_plan WHERE daily_calorie_limit < 2000", null,
    "Duration in days = DATEDIFF(end_date, start_date).");
  q("1S17", "Set 1", "hospital", "The Room Type, and total bed count in each room type (use alias Total Beds).", ["ROOMTYPE", "TOTAL BEDS"],
    "SELECT RoomType AS ROOMTYPE, SUM(BedCount) AS `Total Beds` FROM room GROUP BY RoomType", null,
    "Total bed count of a room type = sum of BedCount of all rooms of that type.");
  q("1S18", "Set 1", "shop", "List each order along with the customer's name, payment method and delivery status.", ["ORDER_ID", "NAME", "PAYMENT_METHOD", "DELIVERY_STATUS"],
    "SELECT o.order_id AS ORDER_ID, u.name AS NAME, p.payment_method AS PAYMENT_METHOD, d.delivery_status AS DELIVERY_STATUS FROM orders o JOIN users u ON o.user_id = u.user_id JOIN payments p ON o.order_id = p.order_id JOIN deliveries d ON o.order_id = d.order_id");
  q("1S19", "Set 1", "shop", "Every user whose email address has 'admin' in it.", ["USER_ID", "NAME", "EMAIL"],
    "SELECT user_id AS USER_ID, name AS NAME, email AS EMAIL FROM users WHERE email LIKE '%admin%'");
  q("1S20", "Set 1", "college", "The first name and last name of instructors, along with the count of courses they teach in term '2'. Sort the results by the number of courses they teach in descending order.", ["INSTRUCTOR_FIRST_NAME", "INSTRUCTOR_LAST_NAME", "NUMBER_OF_COURSES"],
    "SELECT i.first_name AS INSTRUCTOR_FIRST_NAME, i.last_name AS INSTRUCTOR_LAST_NAME, COUNT(c.course_id) AS NUMBER_OF_COURSES FROM instructors i JOIN courses c ON i.instructor_id = c.instructor_id WHERE c.term = '2' GROUP BY i.instructor_id, i.first_name, i.last_name ORDER BY NUMBER_OF_COURSES DESC", [[2, "desc"]],
    "Show only instructors who teach at least one course in term '2'.");
  q("1S21", "Set 1", "shop", "Total payment amount for each payment_status in the payments table.", ["PAYMENT_STATUS", "TOTAL_AMOUNT"],
    "SELECT payment_status AS PAYMENT_STATUS, SUM(amount) AS TOTAL_AMOUNT FROM payments GROUP BY payment_status");
  q("1S23", "Set 1", "shop", "List all customers who have not placed any orders.", ["USER_ID", "NAME", "EMAIL"],
    "SELECT u.user_id AS USER_ID, u.name AS NAME, u.email AS EMAIL FROM users u LEFT JOIN orders o ON u.user_id = o.user_id WHERE o.order_id IS NULL");
  q("1S24", "Set 1", "airline", "The details of boarding pass for passengers having meal as 'Vegetarian' or 'Gluten-free'.", ["BOARDINGPASS_ID", "FLIGHT_ID", "PASSENGER_ID", "GATE", "BAGGAGE", "MEAL"],
    "SELECT boardingpass_id, flight_id, passenger_id, gate, baggage, meal FROM boardingpass WHERE meal IN ('Vegetarian', 'Gluten-free')");
  q("1S25", "Set 1", "shop", "List each product along with the total number of reviews it has received.", ["PRODUCT_ID", "NAME", "REVIEW_COUNT"],
    "SELECT p.product_id AS PRODUCT_ID, p.name AS NAME, COUNT(r.review_id) AS REVIEW_COUNT FROM products p LEFT JOIN reviews r ON p.product_id = r.product_id GROUP BY p.product_id, p.name", null,
    "Include every product. A product with no reviews has review count 0.");
  q("1S26", "Set 1", "shop", "All deliveries where delivery_status is 'failed'.", ["DELIVERY_ID", "ORDER_ID", "DELIVERY_STATUS", "DELIVERY_TIME"],
    "SELECT delivery_id, order_id, delivery_status, delivery_time FROM deliveries WHERE delivery_status = 'failed'");
  q("1S27", "Set 1", "tv", "The channel id and channel name of channels whose name contains two words.", ["CHANNELID", "CHANNELNAME"],
    "SELECT channelid, channelname FROM channel WHERE channelname LIKE '% %' AND channelname NOT LIKE '% % %'", null,
    "Exactly two words, separated by a single space.");
  q("1S28", "Set 1", "shop", "The most expensive product's price in each order. Display the output by descending order of order id.", ["ORDER_ID", "MAX_PRICE"],
    "SELECT oi.order_id AS ORDER_ID, MAX(p.price) AS MAX_PRICE FROM order_items oi JOIN products p ON oi.product_id = p.product_id GROUP BY oi.order_id ORDER BY oi.order_id DESC", [[0, "desc"]]);
  q("1S29", "Set 1", "shop", "Order id, customer's name, payment method and delivery status where order status is 'confirmed' and delivery status is not 'failed'.", ["ORDER_ID", "NAME", "PAYMENT_METHOD", "DELIVERY_STATUS"],
    "SELECT o.order_id AS ORDER_ID, u.name AS NAME, p.payment_method AS PAYMENT_METHOD, d.delivery_status AS DELIVERY_STATUS FROM orders o JOIN users u ON o.user_id = u.user_id JOIN payments p ON o.order_id = p.order_id JOIN deliveries d ON o.order_id = d.order_id WHERE o.order_status = 'confirmed' AND d.delivery_status <> 'failed'");
  q("1S30", "Set 1", "shop", "Number of users (use alias USER_NUMBER) registered in the system.", ["USER_NUMBER"],
    "SELECT COUNT(*) AS USER_NUMBER FROM users");
  q("1S31", "Set 1", "shop", "Review id, user id, product id, rating and review text of reviews where the rating is 5 (five-star reviews).", ["REVIEW_ID", "USER_ID", "PRODUCT_ID", "RATING", "REVIEW_TEXT"],
    "SELECT review_id, user_id, product_id, rating, review_text FROM reviews WHERE rating = 5");
  q("1S32", "Set 1", "tv", "Name of the English movies and the name of the channels which air them.", ["MOVIE_NAME", "CHANNEL_NAME"],
    "SELECT m.moviename AS MOVIE_NAME, c.channelname AS CHANNEL_NAME FROM movie m JOIN movielicense l ON m.licenseid = l.licenseid JOIN channel c ON l.channelid = c.channelid WHERE m.language = 'English'", null,
    "A movie is aired by the channel that holds its license (movie.licenseid → movielicense.channelid).");
  q("1S33", "Set 1", "zoo", "The visitor's name, ticket type, enclosure's name and enclosure's type for all visitors whose ticket type is not 'Child' and enclosure's type is not 'Arctic'.", ["VISITOR_NAME", "TICKET_TYPE", "ENCLOSURE_NAME", "TYPE"],
    "SELECT v.name AS VISITOR_NAME, v.ticket_type AS TICKET_TYPE, e.name AS ENCLOSURE_NAME, e.type AS TYPE FROM visitor v JOIN enclosure_visit ev ON v.visitor_id = ev.visitor_id JOIN enclosure e ON ev.enclosure_id = e.enclosure_id WHERE v.ticket_type <> 'Child' AND e.type <> 'Arctic'", null,
    "Show one row for every visit (enclosure_visit).");
  q("1S34", "Set 1", "tv", "Title of the movie and duration in hours where the right to air the movie is free. Hint: duration in hours = (Duration in mins) / 60.", ["TITLE", "DURATION_HOURS"],
    "SELECT m.moviename AS TITLE, m.duration_mins / 60 AS DURATION_HOURS FROM movie m JOIN movielicense l ON m.licenseid = l.licenseid WHERE l.rightstype = 'Free'");
  q("1S35", "Set 1", "tv", "Movie name, license id and the first word of the movie description where the first word is not 'A'.", ["MOVIE_NAME", "LICENSEID", "FIRST_WORD_DESCRIPTION"],
    "SELECT moviename AS MOVIE_NAME, licenseid AS LICENSEID, SUBSTRING_INDEX(description, ' ', 1) AS FIRST_WORD_DESCRIPTION FROM movie WHERE SUBSTRING_INDEX(description, ' ', 1) <> 'A'");
  q("1S36", "Set 1", "shop", "Order id, user id, payment status and total price for all orders where payment status is 'pending'.", ["ORDER_ID", "USER_ID", "PAYMENT_STATUS", "TOTAL_PRICE"],
    "SELECT order_id, user_id, payment_status, total_price FROM orders WHERE payment_status = 'pending'");
  q("1S37", "Set 1", "tv", "Title, description and genre for TV shows which belong to the 'kids' genre.", ["TITLE", "DESCRIPTION", "GENRE"],
    "SELECT title, description, genre FROM shows WHERE genre = 'kids'", null, "Genre values may be written as 'kids' or 'Kids'; MySQL compares them as equal.");
  q("1S38", "Set 1", "retail", "Staff name, position and total sales (sum of total amounts) for each staff member. Display the output in descending order of total sales. Note: if first name is 'John' and last name is 'Doe', the staff name is displayed as 'John Doe'. Consider only the amounts from orders which are 'Completed'.", ["STAFFNAME", "POSITION", "TOTALSALES"],
    "SELECT CONCAT(s.first_name, ' ', s.last_name) AS STAFFNAME, s.position AS POSITION, SUM(o.total_amount) AS TOTALSALES FROM staffs s JOIN orders o ON s.staff_id = o.staff_id WHERE o.status = 'Completed' GROUP BY s.staff_id, s.first_name, s.last_name, s.position ORDER BY TOTALSALES DESC", [[2, "desc"]]);
  q("1S39", "Set 1", "cricket", "The country and the number of players from each country (use alias Player_Count).", ["COUNTRY", "PLAYER_COUNT"],
    "SELECT country AS COUNTRY, COUNT(*) AS Player_Count FROM players GROUP BY country");
  q("1S40", "Set 1", "shop", "Order id, user id and total price of orders with total price more than 15.", ["ORDER_ID", "USER_ID", "TOTAL_PRICE"],
    "SELECT order_id, user_id, total_price FROM orders WHERE total_price > 15");
  q("1S41", "Set 1", "tv", "Language of the movie and its name concatenated together (use alias Language_Movie_Name) and the license ID of the movie. Display the output in alphabetical order of Language_Movie_Name. Hint: if the movie name is 'Titanic 2' and language is 'Hindi', the Language_Movie_Name column will show 'Hindi_Titanic 2'.", ["LANGUAGE_MOVIE_NAME", "LICENSEID"],
    "SELECT CONCAT(language, '_', moviename) AS Language_Movie_Name, licenseid AS LICENSEID FROM movie ORDER BY Language_Movie_Name", [[0, "asc"]]);

  /* ============================================================ SET 2 */
  q("2S01", "Set 2", "ride", "The full name, license number and plate number of all drivers whose vehicles have a status of 'In Use' and whose number plate ends with '0'. The full name should be created by combining the first name and last name with a space between them.", ["Name", "License_Number", "Plate_Number"],
    "SELECT CONCAT(d.first_name, ' ', d.last_name) AS Name, d.license_number AS License_Number, v.plate_number AS Plate_Number FROM drivers d JOIN vehicles v ON d.vehicle_id = v.vehicle_id WHERE v.status = 'In Use' AND v.plate_number LIKE '%0'");
  q("2S02", "Set 2", "college", "The instructor id, full name of the instructor (use alias full_name) and number of courses (use alias number of courses). Note: full name should be in the format 'John Doe'.", ["INSTRUCTOR_ID", "FULL_NAME", "NUMBER OF COURSES"],
    "SELECT i.instructor_id AS INSTRUCTOR_ID, CONCAT(i.first_name, ' ', i.last_name) AS full_name, COUNT(c.course_id) AS `number of courses` FROM instructors i JOIN courses c ON i.instructor_id = c.instructor_id GROUP BY i.instructor_id, i.first_name, i.last_name");
  q("2S03", "Set 2", "cricket", "The seat numbers (use alias SEATNO) and their stadium name (use alias STADIUMNAME) where the seat category is 'Premium'. Display the result in ascending order of seat numbers.", ["SEATNO", "STADIUMNAME"],
    "SELECT s.seat_number AS SEATNO, st.stadium_name AS STADIUMNAME FROM seats s JOIN stadiums st ON s.stadium_id = st.stadium_id WHERE s.category = 'Premium' ORDER BY s.seat_number", [[0, "asc"]]);
  q("2S04", "Set 2", "cricket", "The seat numbers, their corresponding stadium names and prices, sorted by price from highest to lowest.", ["SEATNUMBER", "STADIUMNAME", "PRICE"],
    "SELECT s.seat_number AS SEATNUMBER, st.stadium_name AS STADIUMNAME, s.price AS PRICE FROM seats s JOIN stadiums st ON s.stadium_id = st.stadium_id ORDER BY s.price DESC", [[2, "desc"]]);
  q("2S05", "Set 2", "cricket", "The player names and ages for all players from India who are older than 30 and belong to the team 'Kolkata Knights'.", ["PLAYERNAME", "AGE"],
    "SELECT p.player_name AS PLAYERNAME, p.age AS AGE FROM players p JOIN teams t ON p.team_id = t.team_id WHERE p.country = 'India' AND p.age > 30 AND t.team_name = 'Kolkata Knights'");
  q("2S07", "Set 2", "social", "The follower_id, first_name, last_name and following_count of the users who follow at least 5 other users.", ["follower_id", "first_name", "last_name", "following_count"],
    "SELECT f.follower_id, u.first_name, u.last_name, COUNT(*) AS following_count FROM follows f JOIN users u ON f.follower_id = u.user_id GROUP BY f.follower_id, u.first_name, u.last_name HAVING COUNT(*) >= 5");
  q("2S08", "Set 2", "tv", "The programmeid and the number of viewers for each programme.", ["programmeid", "total_viewers"],
    "SELECT programmeid, COUNT(*) AS total_viewers FROM viewership GROUP BY programmeid", null,
    "Number of viewers = number of rows in viewership for the programme. Show only programmes that appear in viewership.");
  q("2S09", "Set 2", "college", "The instructor id, full name of the instructor (use alias full_name) and number of scheduled work days in each week. Note: full name should be in the format 'John Doe'.", ["INSTRUCTOR_ID", "FULL_NAME", "NUMBER OF WORKDAYS"],
    "SELECT i.instructor_id AS INSTRUCTOR_ID, CONCAT(i.first_name, ' ', i.last_name) AS full_name, COUNT(DISTINCT s.day_of_week) AS `number of workdays` FROM instructors i JOIN instructor_schedule s ON i.instructor_id = s.instructor_id GROUP BY i.instructor_id, i.first_name, i.last_name", null,
    "instructor_schedule stores the weekly timetable; count the distinct days for each instructor.");
  q("2S10", "Set 2", "ride", "The license number, vehicle id, rating and booking id of all drivers whose rating is greater than or equal to 4.5 and whose booking status is other than 'Cancelled'.", ["License_Number", "Vehicle_ID", "Rating", "Booking_ID"],
    "SELECT d.license_number AS License_Number, d.vehicle_id AS Vehicle_ID, d.rating AS Rating, b.booking_id AS Booking_ID FROM drivers d JOIN bookings b ON d.driver_id = b.driver_id WHERE d.rating >= 4.5 AND b.status <> 'Cancelled'");
  q("2S11", "Set 2", "tv", "The category id and category name whose name starts with 'M'.", ["CATEGORYID", "CATEGORYNAME"],
    "SELECT categoryid, categoryname FROM category WHERE categoryname LIKE 'M%'");
  q("2S12", "Set 2", "ride", "The Ticket ID of all support tickets with status 'Open'.", ["Ticket_ID"],
    "SELECT ticket_id AS Ticket_ID FROM support_tickets WHERE status = 'Open'");
  q("2S13", "Set 2", "tv", "The program id and program name of all the programs that belong to the 'Entertainment' category.", ["PROGRAMMEID", "PROGRAMME_NAME"],
    "SELECT p.programmeid, p.programme_name FROM programme p JOIN category c ON p.categoryid = c.categoryid WHERE c.categoryname = 'Entertainment'");
  q("2S14", "Set 2", "hospital", "The average billing amount for each patient and their assigned doctor. Display the doctor's ID (use alias 'DoctorID'), the patient's full name (use alias 'PatientName') and average billing amount (use alias 'AverageBilling'). Show results only for patients with unpaid bills. Sort the results in descending order of the average billing amount. Hint: PatientName is a combination of first name and last name, like 'John Doe'.", ["DOCTORID", "PATIENTNAME", "AVERAGEBILLING"],
    "SELECT p.PrimaryDoctorID AS DoctorID, CONCAT(p.FirstName, ' ', p.LastName) AS PatientName, AVG(b.TotalAmount) AS AverageBilling FROM patient p JOIN billing b ON p.PatientID = b.PatientID WHERE b.PaymentStatus = 'Unpaid' GROUP BY p.PatientID, p.PrimaryDoctorID, p.FirstName, p.LastName ORDER BY AverageBilling DESC", [[2, "desc"]],
    "The assigned doctor is patient.PrimaryDoctorID. Average only the bills whose PaymentStatus is 'Unpaid'.");
  q("2S15", "Set 2", "music", "The label id and label name (use alias label_name) where the name contains the term 'RECORD'.", ["LABEL_ID", "LABEL_NAME"],
    "SELECT label_id, name AS label_name FROM labels WHERE name LIKE '%RECORD%'");
  q("2S16", "Set 2", "airline", "The flight ID, departure date, departure time, departure location and destination of flights departing after ('2024-02-06'). Sort the results by departure time in ascending order.", ["FLIGHT_ID", "DEPARTURE_DATE", "DEPARTURE_TIME", "FLIGHT_FROM", "FLIGHT_TO"],
    "SELECT flight_id, departure_date, departure_time, flight_from, flight_to FROM flight WHERE departure_date > '2024-02-06' ORDER BY departure_time", [[2, "asc"]]);
  q("2S17", "Set 2", "music", "The genre_name and track_count of the genre with the most tracks, and the genre name that is first in alphabetic order.", ["genre_name", "track_count"],
    "SELECT g.genre_name, COUNT(t.track_id) AS track_count FROM genres g JOIN tracks t ON g.genre_id = t.genre_id GROUP BY g.genre_id, g.genre_name ORDER BY track_count DESC, g.genre_name ASC LIMIT 1", null,
    "Return exactly one row: the genre with the most tracks (tracks.genre_id). If several genres tie, return the one that comes first alphabetically.");
  q("2S18", "Set 2", "college", "The names of students and the courses they are enrolled in. Only include students who have a midterm grade of 'A'. The results should display the student's first name, last name and the course name. Order the results by the student's last name in alphabetical order.", ["STUDENT_FIRST_NAME", "STUDENT_LAST_NAME", "COURSE_NAME"],
    "SELECT s.first_name AS STUDENT_FIRST_NAME, s.last_name AS STUDENT_LAST_NAME, c.course_name AS COURSE_NAME FROM students s JOIN enrollments e ON s.student_id = e.student_id JOIN courses c ON e.course_id = c.course_id WHERE e.midterm_grade = 'A' ORDER BY s.last_name", [[1, "asc"]]);
  q("2S19", "Set 2", "ride", "The payment id, booking id, pickup location and drop off location of all bookings where the time of booking is between 2 PM and 5 PM.", ["Payment_ID", "Booking_ID", "Pickup_Location", "Dropoff_Location"],
    "SELECT p.payment_id AS Payment_ID, b.booking_id AS Booking_ID, b.pickup_location AS Pickup_Location, b.dropoff_location AS Dropoff_Location FROM payments p JOIN bookings b ON p.booking_id = b.booking_id WHERE TIME(b.booking_time) BETWEEN '14:00:00' AND '17:00:00'", null,
    "booking_time is a DATETIME; compare only its time part (14:00:00 to 17:00:00).");
  q("2S20", "Set 2", "company", "The employee ID, name, department name and house rent allowance for employees who work in departments located in either BANGALORE or COCHIN.", ["EMPID", "EMPNAME", "DEPTNAME", "HOUSE_RENT_ALLOWANCE"],
    "SELECT e.empid, e.empname, d.deptname, s.house_rent_allowance FROM employee e JOIN department d ON e.deptid = d.deptid JOIN salary s ON e.empid = s.empid WHERE d.location IN ('BANGALORE', 'COCHIN')");
  q("2S21", "Set 2", "social", "The message Id, sender Id and recipient Id for all messages where sender Id is odd and recipient Id is even, in ascending order of message Ids.", ["MESSAGE_ID", "SENDER_ID", "RECIPIENT_ID"],
    "SELECT message_id, sender_id, recipient_id FROM messages WHERE sender_id % 2 = 1 AND recipient_id % 2 = 0 ORDER BY message_id", [[0, "asc"]]);
  q("2S22", "Set 2", "cricket", "The team name (use alias TEAMNAME) and number of players (use alias TOTALPLAYERS) in each team. Display the results in alphabetical order by the team name.", ["TEAMNAME", "TOTALPLAYERS"],
    "SELECT t.team_name AS TEAMNAME, COUNT(p.player_id) AS TOTALPLAYERS FROM teams t JOIN players p ON t.team_id = p.team_id GROUP BY t.team_id, t.team_name ORDER BY t.team_name", [[0, "asc"]]);
  q("2S23", "Set 2", "ride", "The full name of the user, full name of driver, pickup location and drop off location of all bookings where the booking Id is divisible by 3. The full name should be created by combining the first name and last name with a space between them.", ["USER_NAME", "DRIVER_NAME", "PICKUP_LOCATION", "DROPOFF_LOCATION"],
    "SELECT CONCAT(u.first_name, ' ', u.last_name) AS USER_NAME, CONCAT(d.first_name, ' ', d.last_name) AS DRIVER_NAME, b.pickup_location, b.dropoff_location FROM bookings b JOIN users u ON b.user_id = u.user_id JOIN drivers d ON b.driver_id = d.driver_id WHERE b.booking_id % 3 = 0");
  q("2S24", "Set 2", "music", "The user id, rating and comment of the albums with rating 5.", ["USER_ID", "RATING", "A_COMMENT"],
    "SELECT user_id, rating, a_comment FROM album_ratings WHERE rating = 5");
  q("2S25", "Set 2", "ride", "The Vehicle_ID and Model of vehicles assigned to drivers with a rating greater than 4.7.", ["VEHICLE_ID", "MODEL"],
    "SELECT v.vehicle_id, v.model FROM vehicles v JOIN drivers d ON v.vehicle_id = d.vehicle_id WHERE d.rating > 4.7");
  q("2S27", "Set 2", "social", "Full name (use alias fullname) of the users who have contact with any kind of engineer. Note: full name will be in the format 'John Doe'. Anyone with the keyword 'Engineer' in their job title is considered an engineer (example: Software Engineer, Mechanical Engineer, Engineer etc.).", ["FULLNAME"],
    "SELECT DISTINCT CONCAT(u.first_name, ' ', u.last_name) AS fullname FROM users u JOIN contacts c ON u.user_id = c.user_id JOIN users e ON c.contact_user_id = e.user_id WHERE e.job_title LIKE '%Engineer%'", null,
    "contacts.user_id has contacts.contact_user_id in their contact list. Show each user only once.");
  q("2S28", "Set 2", "social", "The first name and country code of the users' contact number. Note: country code is the first two numbers of the contact number.", ["FIRST_NAME", "COUNTRYCODE"],
    "SELECT first_name, LEFT(contact_number, 2) AS COUNTRYCODE FROM users");
  q("2S29", "Set 2", "social", "The first name, last name and birth date of users who were born in or after the year 1984 and whose birth month is November.", ["FIRST_NAME", "LAST_NAME", "BIRTH"],
    "SELECT first_name, last_name, birth_date AS BIRTH FROM users WHERE YEAR(birth_date) >= 1984 AND MONTH(birth_date) = 11");
  q("2S30", "Set 2", "ride", "The First_Name, Last_Name and Ride_Rating of users who gave a ride rating below 4.5.", ["FIRST_NAME", "LAST_NAME", "RIDE_RATING"],
    "SELECT u.first_name, u.last_name, t.ride_rating FROM users u JOIN bookings b ON u.user_id = b.user_id JOIN trips t ON b.booking_id = t.booking_id WHERE t.ride_rating < 4.5", null,
    "The ride rating is stored in trips; one row per trip.");
  q("2S31", "Set 2", "social", "The message id and content of messages that have 'Hello' in them.", ["MESSAGE_ID", "CONTENT"],
    "SELECT message_id, content FROM messages WHERE content LIKE '%Hello%'");
  q("2S32", "Set 2", "social", "The sender's email address, recipient's email address and message content for all messages where the sender's email contains 'son'.", ["SENDER EMAIL", "RECIPIENT EMAIL", "CONTENT"],
    "SELECT s.email AS `SENDER EMAIL`, r.email AS `RECIPIENT EMAIL`, m.content AS CONTENT FROM messages m JOIN users s ON m.sender_id = s.user_id JOIN users r ON m.recipient_id = r.user_id WHERE s.email LIKE '%son%'");
  q("2S33", "Set 2", "music", "The user_id, first_name and last_name of all users who gave a track rating the same as their album rating.", ["user_id", "first_name", "last_name"],
    "SELECT DISTINCT u.user_id, u.first_name, u.last_name FROM users u JOIN track_ratings t ON u.user_id = t.user_id JOIN album_ratings a ON a.user_id = t.user_id AND a.album_id = t.album_id WHERE t.rating = a.rating", null,
    "Compare a user's track rating with the same user's rating of the album that track belongs to. Show each user only once.");
  q("2S34", "Set 2", "ride", "The Trip_ID and Booking_ID of the trips whose distance travelled was greater than 5 but less than 8.", ["TRIP_ID", "BOOKING_ID"],
    "SELECT trip_id, booking_id FROM trips WHERE distance_travelled > 5 AND distance_travelled < 8");
  q("2S35", "Set 2", "social", "The users (use alias UserName) and their emails (use alias EmailID) who have a phone number ending with '29'.", ["USERNAME", "EMAILID"],
    "SELECT username AS UserName, email AS EmailID FROM users WHERE phone LIKE '%29'");
  q("2S38", "Set 2", "tv", "The first 5 programme names in ascending order.", ["programme_name"],
    "SELECT programme_name FROM programme ORDER BY programme_name LIMIT 5", [[0, "asc"]]);
  q("2S40", "Set 2", "music", "The album title, artist name and label name of all the albums that were released in the year 2020.", ["TITLE", "ARTIST_NAME", "LABEL_NAME"],
    "SELECT a.title, ar.artist_name, l.name AS LABEL_NAME FROM albums a JOIN artists ar ON a.artist_id = ar.artist_id JOIN labels l ON a.label_id = l.label_id WHERE YEAR(a.release_date) = 2020");
  q("2S41", "Set 2", "music", "The album Id, track number and average of ratings associated with each album Id and track number.", ["ALBUM_ID", "TRACK_NUM", "AVERAGE RATING"],
    "SELECT album_id, track_num, AVG(rating) AS `AVERAGE RATING` FROM track_ratings GROUP BY album_id, track_num");
  q("2S42", "Set 2", "social", "The full name of users who are followers and the full name of the users they are following, in the follows table. Note: the full name should be created by combining the first name and last name with a space between them.", ["FOLLOWER NAME", "FOLLOWING NAME"],
    "SELECT CONCAT(a.first_name, ' ', a.last_name) AS `FOLLOWER NAME`, CONCAT(b.first_name, ' ', b.last_name) AS `FOLLOWING NAME` FROM follows f JOIN users a ON f.follower_id = a.user_id JOIN users b ON f.following_id = b.user_id");
  q("2S43", "Set 2", "ride", "The Model, Plate_Number and Status of the vehicles with status either 'Available' or 'Under Maintenance'.", ["Model", "Plate_Number", "Status"],
    "SELECT model, plate_number, status FROM vehicles WHERE status IN ('Available', 'Under Maintenance')");
  q("2S44", "Set 2", "cricket", "The first name of the player (use alias FIRSTNAME) and coach name (use alias coachname) of players who belong to 'Chennai Champions'. Note: the first name for a player named 'John Doe' is 'John'.", ["FIRSTNAME", "COACHNAME"],
    "SELECT SUBSTRING_INDEX(p.player_name, ' ', 1) AS FIRSTNAME, t.coach_name AS coachname FROM players p JOIN teams t ON p.team_id = t.team_id WHERE t.team_name = 'Chennai Champions'");
  q("2S45", "Set 2", "ride", "The driver Id, first name, last name and rating for all drivers with a first name containing the letter 'o' and rating greater than or equal to 4.50, sorted in ascending order of ratings.", ["DRIVER_ID", "FIRST_NAME", "LAST_NAME", "RATING"],
    "SELECT driver_id, first_name, last_name, rating FROM drivers WHERE first_name LIKE '%o%' AND rating >= 4.50 ORDER BY rating", [[3, "asc"]]);
  q("2S46", "Set 2", "ride", "The user Id, email, phone number and registration date for all users whose user Id is odd and who registered in the year 2023.", ["USER_ID", "EMAIL", "PHONE_NUMBER", "REGISTRATION_DATE"],
    "SELECT user_id, email, phone_number, registration_date FROM users WHERE user_id % 2 = 1 AND YEAR(registration_date) = 2023");
  q("2S47", "Set 2", "ride", "The Trip_ID and Booking_ID where the ride rating is below 4.5.", ["TRIP_ID", "BOOKING_ID"],
    "SELECT trip_id, booking_id FROM trips WHERE ride_rating < 4.5");
  q("2S48", "Set 2", "ride", "The First_Name and Last_Name of all users whose first name starts with 'S'.", ["First_Name", "Last_Name"],
    "SELECT first_name, last_name FROM users WHERE first_name LIKE 'S%'", null, "", true);

  const API = {QUESTIONS: Q};
  if (typeof module !== "undefined") module.exports = API; else root.SQLBank = API;
})(this);
