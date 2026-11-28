/* Question bank for the Communication Practice Lab.
   All items are original practice examples written for this course, not past Cognizant questions.
   To add a new mock: copy MOCKS[0], change the id/title and the items, and add it to the array. */
window.MOCKS = [
{
  id: "mock1",
  title: "Full Mock 1",
  sections: {
    A: {
      title: "Reading and listening", minutes: 16,
      read: [
        "The meeting has been moved to Thursday afternoon.",
        "Please carry your identity card to the test centre.",
        "Our office will remain closed on the second Saturday of every month.",
        "The new canteen serves fresh food from eight in the morning.",
        "Customers can now return damaged products within thirty days.",
        "Although the weather was poor, the training session started on time.",
        "The project manager asked everyone to update their weekly reports.",
        "Regular exercise improves concentration, sleep and overall health.",
        "The company recently opened a development centre in Coimbatore.",
        "Specific questions about the schedule should be sent to the support team.",
        "Despite several technical difficulties, the team delivered the application ahead of schedule.",
        "Environmental experts believe that small daily habits can make a remarkable difference."
      ],
      repeat: [
        "Please switch off your phone.",
        "The bus leaves at seven thirty.",
        "I will send you the file tonight.",
        "She has already finished the report.",
        "The training starts on Monday at ten.",
        "Our team won the quiz competition last week.",
        "Please remember to submit the form by Friday evening.",
        "The client has asked for a short call tomorrow morning.",
        "Most of the employees prefer to work from the office on Mondays.",
        "If the internet stops working, please contact the help desk immediately.",
        "The results of the annual survey will be shared with everyone next week."
      ]
    },
    B: {
      title: "Speak on a topic", minutes: 7, think: 30, speak: 60,
      topics: [
        { t: "Introduce yourself and talk about your goals for the next two years.", k: ["name","college","study","goal","career","skill","learn","year","company","work"] },
        { t: "The importance of time management for students.", k: ["time","plan","schedule","priority","deadline","study","manage","exam","focus","habit"] },
        { t: "Should college education focus more on practical skills than theory?", k: ["practical","skill","theory","industry","project","job","learn","internship","knowledge","experience"] },
        { t: "How can people reduce plastic waste in daily life?", k: ["plastic","waste","bag","recycle","reuse","environment","bottle","shop","pollution","cloth"] }
      ]
    },
    C: {
      title: "Grammar", minutes: 20,
      /* Mixed patterns. t = type:
         listen_fill: voice reads the full sentence, then type the missing word
         fill:        voice reads the sentence with "blank", then type the right word(s)
         error:       voice reads a sentence with one error, then type the correct word (or the whole corrected sentence)
         mcq:         choose the option (with "say" = voice plays first)
         ans = accepted answers (case and punctuation are ignored). */
      qs: [
        { t: "listen_fill", say: "She has been working here since 2021.", show: "She ___ been working here since 2021.", ans: ["has"], why: "'since' + present perfect continuous: has been + -ing." },
        { t: "listen_fill", say: "The meeting was postponed till next Monday.", show: "The meeting was postponed ___ next Monday.", ans: ["till", "until"], why: "postponed till / until a time." },
        { t: "listen_fill", say: "He is an honest man.", show: "He is ___ honest man.", ans: ["an"], why: "'honest' starts with a vowel sound → an." },
        { t: "listen_fill", say: "Neither the manager nor the employees were present.", show: "Neither the manager nor the employees ___ present.", ans: ["were"], why: "neither…nor: the verb agrees with the nearer subject (employees)." },
        { t: "listen_fill", say: "I look forward to meeting you soon.", show: "I look forward to ___ you soon.", ans: ["meeting"], why: "look forward to + -ing." },
        { t: "listen_fill", say: "The report was submitted yesterday.", show: "The report ___ submitted yesterday.", ans: ["was"], why: "Past passive: was + V3." },
        { t: "listen_fill", say: "If I were you, I would accept the offer.", show: "If I were you, I ___ accept the offer.", ans: ["would"], why: "Second conditional: would + V1." },
        { t: "listen_fill", say: "She is good at solving puzzles.", show: "She is good ___ solving puzzles.", ans: ["at"], why: "good at." },
        { t: "listen_fill", say: "They have already finished the project.", show: "They ___ already finished the project.", ans: ["have"], why: "'already' + present perfect: have + V3." },
        { t: "listen_fill", say: "By the time we arrived, the train had left.", show: "By the time we arrived, the train ___ left.", ans: ["had"], why: "'by the time' + past → past perfect." },
        { t: "fill", say: "Each of the students, blank, a laptop.", show: "Each of the students ___ a laptop. (have)", ans: ["has"], why: "'Each of' takes a singular verb." },
        { t: "fill", say: "The children, blank, football when it started to rain.", show: "The children ___ football when it started to rain. (play)", ans: ["were playing"], why: "Action in progress, interrupted → past continuous." },
        { t: "fill", say: "I have lived in Pune, blank, five years.", show: "I have lived in Pune ___ five years.", ans: ["for"], why: "'for' + a period of time." },
        { t: "fill", say: "The new bridge will, blank, next year.", show: "The new bridge will ___ next year. (complete)", ans: ["be completed"], why: "Future passive: will be + V3." },
        { t: "fill", say: "She avoided, blank, the question.", show: "She avoided ___ the question. (answer)", ans: ["answering"], why: "avoid + -ing." },
        { t: "fill", say: "Mathematics, blank, my favourite subject.", show: "Mathematics ___ my favourite subject. (be)", ans: ["is"], why: "Subjects ending in -ics take a singular verb." },
        { t: "fill", say: "He apologised, blank, being late.", show: "He apologised ___ being late.", ans: ["for"], why: "apologise for something." },
        { t: "fill", say: "If it rains tomorrow, we, blank, at home.", show: "If it rains tomorrow, we ___ at home. (stay)", ans: ["will stay", "shall stay"], why: "First conditional: will + V1." },
        { t: "error", say: "She don't like coffee.", show: "She don't like coffee.", ans: ["doesn't", "does not", "she doesn't like coffee", "she does not like coffee"], why: "Third person singular: she doesn't." },
        { t: "error", say: "One of my friends live in Delhi.", show: "One of my friends live in Delhi.", ans: ["lives", "one of my friends lives in delhi"], why: "'One of' takes a singular verb: lives." },
        { t: "error", say: "I have seen him yesterday.", show: "I have seen him yesterday.", ans: ["saw", "i saw him yesterday"], why: "A finished past time (yesterday) needs the simple past." },
        { t: "error", say: "The news are very good.", show: "The news are very good.", ans: ["is", "the news is very good"], why: "'news' is singular." },
        { t: "error", say: "She is married with a doctor.", show: "She is married with a doctor.", ans: ["to", "married to", "she is married to a doctor"], why: "married to someone." },
        { t: "error", say: "He has went to the market.", show: "He has went to the market.", ans: ["gone", "has gone", "he has gone to the market"], why: "Present perfect uses V3: has gone." },
        { t: "error", say: "There is many reasons for the delay.", show: "There is many reasons for the delay.", ans: ["are", "there are", "there are many reasons for the delay"], why: "'many reasons' is plural → there are." },
        { t: "error", say: "He is senior than me in the office.", show: "He is senior than me in the office.", ans: ["to", "senior to", "he is senior to me in the office"], why: "senior / junior / superior take 'to', not 'than'." },
        { t: "mcq", show: "Hardly had I entered the room ___ the lights went out.", opts: ["than", "when", "then", "while"], right: 1, why: "Hardly … when." },
        { t: "mcq", show: "Not only the manager but also the employees ___ responsible.", opts: ["is", "are", "was", "has been"], right: 1, why: "not only…but also: the verb agrees with the nearer subject." },
        { t: "mcq", show: "___ hour ago, the server stopped working.", opts: ["A", "An", "The", "no article"], right: 1, why: "'hour' starts with a vowel sound → an." },
        { t: "mcq", show: "She prefers tea ___ coffee.", opts: ["than", "to", "over than", "from"], right: 1, why: "prefer A to B." },
        { t: "mcq", say: "Which sentence is correct? A. He did not went to the office. B. He did not go to the office. C. He not went to the office. D. He does not went to the office.", show: "Listen, then choose the correct sentence.", opts: ["He did not went to the office.", "He did not go to the office.", "He not went to the office.", "He does not went to the office."], right: 1, why: "did not + V1." },
        { t: "mcq", say: "Every student and teacher, blank, invited to the function.", show: "Every student and teacher ___ invited to the function.", opts: ["were", "was", "are", "have"], right: 1, why: "'Every' before nouns joined by 'and' still takes a singular verb." },
        { t: "mcq", say: "The work must, blank, before Friday.", show: "The work must ___ before Friday.", opts: ["finish", "be finished", "finished", "finishing"], right: 1, why: "Modal passive: must be + V3." },
        { t: "mcq", say: "Had I known about the traffic, I, blank, earlier.", show: "Had I known about the traffic, I ___ earlier.", opts: ["would leave", "will leave", "would have left", "had left"], right: 2, why: "Third conditional: would have + V3." }
      ]
    },
    D: {
      title: "Listening comprehension", minutes: 15,
      passages: [
        { title: "Office notice", parts: [["A", "Attention, all staff. The company email system will be down for maintenance this Saturday from ten p.m. to six a.m. on Sunday. During this time, the VPN will also be unavailable, so remote access will not work. Please save your work and log out of all systems before ten p.m. on Saturday. If you face any problems after the maintenance, call the IT help desk on extension two two zero zero."]],
          qs: [["When will the maintenance start?", ["Friday at 10 p.m.", "Saturday at 10 p.m.", "Sunday at 6 a.m.", "Saturday at 6 a.m."], 1],
               ["Which services will be unavailable?", ["Only the printers", "Email and the VPN", "Only the website", "The phone lines"], 1],
               ["What should staff do before the maintenance?", ["Restart their laptops", "Save their work and log out", "Call the help desk", "Change their passwords"], 1],
               ["What is the help desk extension?", ["2020", "2002", "2200", "2220"], 2]] },
        { title: "A short health talk", parts: [["A", "Walking for just thirty minutes a day has many benefits. It strengthens the heart, improves your mood and helps you sleep better at night. Doctors usually recommend walking at least five days a week. However, if you are not used to exercise, you do not need to start with thirty minutes. Begin with ten minutes a day and increase the time slowly. The most important thing is to make walking a regular habit rather than doing a lot once in a while."]],
          qs: [["What is the main idea of the talk?", ["Walking is boring", "Regular walking has health benefits", "Running is better than walking", "Sleep is more important than exercise"], 1],
               ["How many days a week do doctors usually recommend?", ["At least three", "At least four", "At least five", "Every day only"], 2],
               ["How should beginners start?", ["With thirty minutes", "With ten minutes a day", "With one hour on Sundays", "With running"], 1],
               ["What does the speaker say matters most?", ["Walking fast", "Walking a long distance", "Making walking a regular habit", "Walking in the morning"], 2]] },
        { title: "A phone conversation", parts: [["A", "Hello, am I speaking to Priya?"], ["B", "Yes, this is Priya."], ["A", "Hi Priya, I'm calling from the HR team about your interview. Unfortunately, the panel is not available on Tuesday at eleven. Could we move it to Thursday at three in the afternoon?"], ["B", "Thursday at three works for me. Will it be in person?"], ["A", "No, it will be an online interview. You will receive the meeting link by email. Please also email us your updated resume by Wednesday."], ["B", "Sure, I'll send it today. Thank you."]],
          qs: [["Why is the interview being changed?", ["Priya is busy", "The panel is not available", "The office is closed", "The link did not work"], 1],
               ["When is the new interview time?", ["Tuesday at 11", "Wednesday at 3", "Thursday at 3", "Thursday at 11"], 2],
               ["How will the interview take place?", ["In person", "Online", "By phone only", "At a college"], 1],
               ["What must Priya send by Wednesday?", ["Her ID proof", "Her updated resume", "Her mark sheets", "The meeting link"], 1]] },
        { title: "A village story", parts: [["A", "Two years ago, a small village in Rajasthan installed solar panels on its school and health centre. Since then, the village has cut its electricity bills by about forty percent. The power is also more reliable, so children can study in the evenings without depending on kerosene lamps. The village council was so happy with the results that it now plans to set up a small wind turbine next year to produce even more clean energy."]],
          qs: [["Where were the solar panels installed?", ["On every house", "On the school and health centre", "On the council office only", "On the railway station"], 1],
               ["By how much did electricity bills fall?", ["About 14 percent", "About 24 percent", "About 40 percent", "About 60 percent"], 2],
               ["How has the change helped children?", ["They get free laptops", "They can study in the evenings", "They have shorter school days", "They travel less"], 1],
               ["What does the council plan to do next?", ["Remove the solar panels", "Build a new school", "Set up a small wind turbine", "Buy kerosene lamps"], 2]] }
      ]
    }
  }
}
];
