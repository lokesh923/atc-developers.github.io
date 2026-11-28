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
      qs: [
        ["The manager ___ the report before the meeting started.", ["has checked", "had checked", "checks", "will check"], 1, "Earlier of two past actions → past perfect."],
        ["Each of the employees ___ given a laptop.", ["were", "are", "was", "have been"], 2, "'Each of' takes a singular verb."],
        ["She is ___ European citizen.", ["a", "an", "the", "no article"], 0, "'European' starts with a 'yu' consonant sound → a."],
        ["I have been waiting here ___ forty minutes.", ["since", "for", "from", "by"], 1, "'for' + a period of time."],
        ["If I ___ more time, I would learn French.", ["have", "had", "will have", "having"], 1, "Second conditional: if + past, would + V1."],
        ["The new bridge ___ next year.", ["will complete", "will be completed", "completes", "is completing"], 1, "The bridge doesn't complete itself → future passive."],
        ["He avoided ___ the question directly.", ["to answer", "answer", "answering", "answered"], 2, "avoid + -ing."],
        ["We are not used ___ such cold weather.", ["to", "with", "for", "at"], 0, "be used to + noun / -ing."],
        ["Mathematics ___ my favourite subject.", ["are", "is", "were", "have been"], 1, "Subjects ending in -ics take a singular verb."],
        ["She ___ in this company since 2021.", ["works", "worked", "has worked", "is working"], 2, "'since' + present perfect."],
        ["The children ___ football when it started to rain.", ["played", "were playing", "are playing", "have played"], 1, "Action in progress, interrupted → past continuous."],
        ["Please reply ___ the email by Friday.", ["at", "on", "to", "for"], 2, "reply to."],
        ["The meeting has been postponed ___ next Monday.", ["till", "since", "for", "from"], 0, "postponed till / until a time."],
        ["Neither Ravi nor his friends ___ at the party.", ["was", "were", "is", "has been"], 1, "neither…nor: verb agrees with the nearer subject (friends)."],
        ["You ___ wear a helmet while riding a bike; it is the law.", ["might", "must", "may", "could"], 1, "Strong obligation → must."],
        ["The letter ___ yesterday.", ["posted", "was posted", "is posted", "has posted"], 1, "Past passive: was + V3."],
        ["I would rather ___ at home tonight.", ["stay", "to stay", "staying", "stayed"], 0, "would rather + V1."],
        ["The number of students in the class ___ increasing.", ["are", "is", "were", "have been"], 1, "'The number of' takes a singular verb."],
        ["She is the ___ student in the batch.", ["more intelligent", "most intelligent", "intelligenter", "much intelligent"], 1, "Superlative: the most + adjective."],
        ["If you heat water to 100 degrees Celsius, it ___.", ["boils", "will boiled", "boiled", "boiling"], 0, "Zero conditional (fact): present + present."],
        ["By next June, they ___ the project.", ["complete", "will have completed", "have completed", "completing"], 1, "'By' + future time → future perfect."],
        ["He apologised ___ being late.", ["to", "for", "about", "on"], 1, "apologise for something."],
        ["The book ___ you gave me is very useful.", ["who", "which", "whom", "whose"], 1, "Relative pronoun for things → which (or that)."],
        ["We will start the meeting ___ everyone arrives.", ["as soon as", "unless", "although", "despite"], 0, "Time clause: as soon as."],
        ["Not only ___ late, but he also forgot the documents.", ["he came", "did he come", "he did come", "came he"], 1, "'Not only' at the start → question order (inversion)."],
        ["The guests ___ by the time we reached the hall.", ["left", "have left", "had left", "leaving"], 2, "'by the time' + past → past perfect."],
        ["She speaks English very ___.", ["fluent", "fluently", "fluence", "more fluent"], 1, "An adverb describes the verb 'speaks'."],
        ["There ___ a lot of traffic on the road today.", ["are", "is", "were", "have"], 1, "'traffic' is uncountable → is."],
        ["My brother, along with his friends, ___ going to Goa.", ["are", "is", "were", "have been"], 1, "'along with' → verb agrees with the first subject."],
        ["He was accused ___ stealing the files.", ["for", "with", "of", "about"], 2, "accused of."],
        ["The work must ___ before the deadline.", ["finish", "be finished", "finished", "finishing"], 1, "Modal passive: must be + V3."],
        ["Had I known about the traffic, I ___ earlier.", ["would leave", "will leave", "would have left", "had left"], 2, "Third conditional (inverted): would have + V3."],
        ["___ hour ago, the server stopped working.", ["A", "An", "The", "no article"], 1, "'hour' starts with a vowel sound → an."],
        ["She prefers tea ___ coffee.", ["than", "to", "over than", "from"], 1, "prefer A to B."]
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
