from fw import *
import sqlite3
def H(topic,text,ok,wr,ex,d='Easy'):return Q(topic,text,ok,wr,ex,d)
DAY1=[
H('Exam Pattern','How many sections does the TCS NQT test have (Numerical, Verbal, Reasoning, Advanced Quant+Reasoning, Advanced Coding)?',5,[4,6,3],'Numerical, Verbal, Reasoning, Advanced (Quant + Reasoning) and Advanced Coding make 5 sections.'),
H('Exam Pattern','Four sections are 25 minutes each and Advanced Coding is 90 minutes. What is the total test time?','190 minutes',['150 minutes','165 minutes','210 minutes'],'25 × 4 + 90 = 190 minutes.'),
H('Exam Pattern','Numerical Ability has 20 questions in 25 minutes. How many seconds per question on average?','75 seconds',['60 seconds','90 seconds','125 seconds'],'25 × 60 = 1500 seconds; 1500 / 20 = 75 seconds.'),
H('Exam Pattern','How much time does a sentence-completion question get in the Verbal section?','25 seconds',['60 seconds','10 seconds','90 seconds'],'The Verbal section has 20 sentence completions at 25 seconds each.'),
H('Exam Pattern','In Passage Recall, how long do you see the passage and how long do you get to write?','30 seconds to read, 90 seconds to write',['90 seconds to read, 30 seconds to write','2 minutes to read, 2 minutes to write','30 seconds to read, 9 minutes to write'],'Each passage is shown for 30 seconds, then you write what you remember within 90 seconds.'),
H('Exam Pattern','How many questions are in the Advanced Quant + Reasoning section, and how much time is given?','14 questions in 25 minutes',['20 questions in 25 minutes','14 questions in 45 minutes','10 questions in 25 minutes'],'The Advanced section has 14 questions in 25 minutes.','Medium'),
H('Registration','Which category should you choose on the TCS NextStep portal for the NQT IT roles?','IT',['BPS','Management','Finance'],'Register in the IT category for the NQT (Ninja, Digital, Prime).'),
H('Registration','After registering, which ID must you save carefully?','CT/DT reference ID',['Aadhaar number','Roll number','PAN number'],'Your CT/DT reference ID identifies your application; save it safely.'),
H('Registration','After you click Apply for Drive, what status should your application show?','Applied for Drive',['Registered only','Shortlisted','Selected'],'The portal status must read “Applied for Drive”. Otherwise you have not finished applying.','Medium'),
H('Selection','Which three interview rounds can follow a cleared NQT?','Technical, Managerial and HR',['Aptitude, Group Discussion and HR','Technical, Typing and HR','Coding, Aptitude and Managerial'],'Interviews are Technical, Managerial and HR.','Medium')]
VERB12=[
H('Email Writing','Which subject line is best for an email to your manager requesting two days of leave?','Leave request for 18 and 19 September',['Please read','Hello sir','URGENT!!!'],'A good subject line is short and specific: it says the purpose and the dates.'),
H('Email Writing','Which opening sentence is best for a formal email requesting leave?','I am writing to request leave on 18 and 19 September.',['Hey, I need leave on 18 and 19.','Give me leave on 18 and 19 September.','Sir, leave please.'],'A formal email states its purpose in the first sentence, in a polite tone.'),
H('Email Writing','Which closing is suitable for a formal email?','Regards, Aman Verma',['Bye, Aman','Okay then, see you','Thanks lol, Aman'],'A formal closing (Regards / Sincerely) is followed by your full name.'),
H('Email Writing','In a leave email, which sentence shows that you have planned ahead?','My work is up to date and my teammate will handle urgent tasks.',['I will see what happens at work.','Nobody else can do my tasks.','I may or may not return on time.'],'Mentioning handover shows responsibility and helps the manager approve.','Medium'),
H('Email Writing','You are thanking a trainer for a session. Which sentence is best?','Thank you for the session; the examples on time management were very useful.',['The session was ok I guess.','Thanks dude, nice session.','I did not understand much but thanks.'],'A thank-you email names a specific useful point and stays polite.','Medium'),
H('Passage Recall','While reading a passage for 30 seconds, what should you note first?','Names, numbers, dates and places',['Adjectives and adverbs','Only the first sentence','The writing style'],'Facts like names, numbers, dates and places are what recall is checked on.'),
H('Passage Recall','During the 90 seconds of writing in Passage Recall, what is the best approach?','Write short, clear sentences in the order of events',['Add your own opinion to make it interesting','Copy the passage word for word from memory','Leave out all numbers'],'Short sentences in order cover the facts quickly; do not invent or add opinions.'),
H('Grammar','The number of applicants for the post ___ increased this year.','has',['have','are','were'],'The subject is “the number” (singular): has increased.','Medium'),
H('Grammar','She has been working here ___ 2019.','since',['for','from','by'],'‘Since’ goes with a point in time (2019).'),
H('Grammar','Please send the report ___ Thursday at the latest.','by',['until','since','at'],'‘By’ gives a deadline: not later than Thursday.','Medium')]
OOP=[
H('OOP','Which OOP principle hides the internal data of an object and exposes it through methods?','Encapsulation',['Inheritance','Polymorphism','Recursion'],'Encapsulation bundles data and methods and hides the data behind a public interface.'),
H('OOP','Defining two methods with the same name but different parameter lists in one class is called:','Method overloading',['Method overriding','Inheritance','Abstraction'],'Overloading = same name, different parameters (resolved at compile time).'),
H('OOP','A child class provides its own version of a method already defined in the parent class. This is:','Method overriding',['Method overloading','Encapsulation','Data hiding'],'Overriding = same signature in the child class (resolved at run time).'),
H('OOP','Which statement about an abstract class is TRUE?','It can have both abstract and concrete methods',['It can be instantiated directly','It cannot have a constructor','It must have only abstract methods'],'An abstract class can mix abstract and implemented methods but cannot be instantiated.','Medium'),
H('OOP','In Java, how can a class get multiple types of behaviour from several sources?','By implementing multiple interfaces',['By extending multiple classes','By using multiple constructors','By using static methods'],'Java does not allow multiple inheritance of classes but allows implementing many interfaces.','Medium'),
H('OOP','What does the keyword static mean for a member?','It belongs to the class, not to a single object',['It can never change its value','It is created only inside a constructor','It is hidden from other classes'],'A static member is shared by all objects of the class.'),
H('OOP','What is the purpose of a constructor?','To initialise an object when it is created',['To destroy an object','To copy a class','To import a package'],'A constructor runs automatically at object creation to set the initial state.'),
H('OOP','“A Dog is an Animal” is an example of which relationship?','IS-A (inheritance)',['HAS-A (composition)','USES-A','CAN-DO'],'Inheritance models an IS-A relationship.'),
H('OOP','Run-time polymorphism in Java is achieved through:','Method overriding',['Method overloading','Operator overloading','Static binding'],'Overridden methods are chosen at run time depending on the actual object.','Medium'),
H('OOP','Which access modifier makes a member visible only inside its own class?','private',['public','protected','default (package)'],'Private members are accessible only within the same class.'),
H('OOP','What does the diamond problem refer to?','Ambiguity when a class inherits from two classes that share a common ancestor',['A class with four constructors','A loop that never ends','A method that returns two values'],'It is the ambiguity in multiple inheritance; Java avoids it by disallowing multiple class inheritance.','Hard'),
H('OOP','Which keyword in Java refers to the parent class from the child class?','super',['this','parent','base'],'super refers to the immediate parent class.'),
H('OOP','Can a static method be overridden in a subclass?','No, it is hidden, not overridden',['Yes, always','Yes, if it is public','Only inside an interface'],'Static methods belong to the class, so they are hidden (not overridden).','Hard'),
H('OOP','Which concept shows only essential features and hides the implementation detail?','Abstraction',['Polymorphism','Inheritance','Overloading'],'Abstraction exposes what an object does, not how.')]
OSNET=[
H('Operating Systems','What is the main difference between a process and a thread?','A thread shares memory with its process; a process has its own memory',['A thread has more memory than a process','A process cannot run on a CPU','A thread needs its own operating system'],'Threads within a process share code and data; processes are isolated.'),
H('Operating Systems','How many conditions must hold together for a deadlock to occur?',4,[2,3,5],'Mutual exclusion, hold and wait, no pre-emption and circular wait: four conditions.','Medium'),
H('Operating Systems','Which scheduling algorithm gives each process a fixed time slice in turn?','Round Robin',['First Come First Served','Shortest Job First','Priority scheduling'],'Round Robin uses a time quantum for each process in a cycle.'),
H('Operating Systems','What does virtual memory allow?','Running programs larger than the physical RAM',['Faster network speed','A larger hard disk','Unlimited CPU cores'],'Virtual memory uses disk space to extend the apparent memory available.','Medium'),
H('Operating Systems','Which tool lets only one thread enter a critical section at a time?','Mutex',['Cache','Compiler','Router'],'A mutex (mutual exclusion lock) allows one thread in the critical section.'),
H('Operating Systems','In paging, what maps a logical page to a physical frame?','The page table',['The stack','The compiler','The router'],'The page table stores the page-to-frame mapping.','Medium'),
H('Networks','How many layers does the OSI model have?',7,[4,5,6],'Physical, Data Link, Network, Transport, Session, Presentation and Application.'),
H('Networks','Which protocol is connection-oriented and guarantees ordered delivery?','TCP',['UDP','ICMP','ARP'],'TCP sets up a connection and retransmits lost data; UDP does not.'),
H('Networks','Which protocol is preferred for fast live video streaming where a few lost packets are acceptable?','UDP',['TCP','FTP','SMTP'],'UDP has less overhead and no retransmission, so it suits live streams.','Medium'),
H('Networks','What is the default port for HTTPS?',443,[80,21,25],'HTTP uses 80 and HTTPS uses 443.'),
H('Networks','What does DNS do?','Translates domain names into IP addresses',['Encrypts web traffic','Assigns MAC addresses','Blocks viruses'],'DNS is the internet’s phone book for names and IP addresses.'),
H('Networks','Which device connects different networks and forwards packets between them?','Router',['Hub','Repeater','Switch only within one LAN'],'A router works at the network layer and links different networks.'),
H('Networks','Which OSI layer is responsible for end-to-end delivery and port numbers?','Transport layer',['Network layer','Data Link layer','Application layer'],'The Transport layer (TCP/UDP) uses ports for end-to-end communication.','Medium'),
H('Networks','Which protocol resolves an IP address to a MAC address on a local network?','ARP',['DNS','DHCP','HTTP'],'ARP maps IP addresses to MAC addresses.','Hard')]
HR=[
H('HR Interview','The interviewer says “Tell me about yourself.” What is the best approach?','Give a 60–90 second summary of education, skills, a project and why IT',['Read your full resume aloud','Say “It is all in my resume”','Talk only about your hobbies for five minutes'],'A short structured summary shows clarity; the resume is a prompt, not a script.','Medium'),
H('HR Interview','“Why do you want to join TCS?” Which answer is strongest?','TCS offers wide learning programmes, varied client projects and long-term growth, which fit my goals',['Because everyone applies to TCS','Because I need any job','Because my friend works there'],'A good answer names specific reasons connected to your own goals.','Medium'),
H('HR Interview','You are asked about a weakness. What is the best answer?','Name a real weakness and describe how you are improving it',['Say you have no weakness','Name a skill the job needs most','Change the topic'],'Honesty plus a plan shows self-awareness.','Medium'),
H('HR Interview','You are asked if you are ready to relocate. If you are, what should you do?','Say yes clearly and mention you are flexible about location',['Say yes but add complaints about big cities','Ask them to avoid relocating you','Give a very long reason'],'A clear, positive answer is best.'),
H('HR Interview','A teammate is not doing their part. What does a good answer show?','You first talk to the teammate privately, then escalate only if needed',['You report them to the manager immediately','You do their work silently forever','You ignore the problem'],'Direct, respectful communication first, escalation only if it fails.','Medium'),
H('HR Interview','Which structure is useful for answering behavioural questions?','STAR: Situation, Task, Action, Result',['SWOT','CRUD','OSI'],'STAR gives a clear, complete story.')]
STRAT=[
H('Exam Strategy','In Numerical, a question is taking more than 2 minutes with no progress. What should you do?','Mark it, move on and come back if time remains',['Keep trying until you solve it','Guess without reading the options','Stop the test'],'The average is 75 s per question; one stuck question should not cost several others.'),
H('Exam Strategy','Advanced Coding gives 90 minutes for 2 problems. What is a sensible first step?','Read both problems and start with the one you understand best',['Start with the longer problem','Write code immediately without reading','Spend 60 minutes on one problem'],'Reading both first lets you pick the easier one and plan time.'),
H('Exam Strategy','Your optimised code is not working in a coding problem. What is a good fallback?','Submit a correct brute-force solution that passes some test cases',['Submit nothing','Keep rewriting until the last second','Copy the sample output'],'A correct brute force earns partial credit on smaller test cases.','Medium'),
H('Exam Strategy','Why should you test your code on an empty or one-element input before submitting?','Edge cases are a common reason for failed test cases',['The compiler requires it','It makes code faster','The sample always fails otherwise'],'Edge cases are where hidden test cases usually catch mistakes.'),
H('Exam Strategy','In a full mock, which part is best to review FIRST?','Coding, then Advanced, then the Foundation sections',['Only the sections you scored full marks in','Only the Verbal section','Nothing; just take another mock'],'Coding and Advanced give the biggest marks per mistake; review them while the code is fresh.','Medium'),
H('Exam Strategy','What is the best use of the 5 minutes left in the coding section?','Run your code on a small and an edge test and submit',['Start a new problem from scratch','Rename variables','Close the browser'],'Verifying and submitting beats starting a new idea.'),
H('Exam Strategy','Why take a full mock in the same time slot as your real test?','Your body and focus adjust to that time of day',['The questions are easier then','The timer runs slower','It is required by TCS'],'Practising at the same hour trains alertness.'),
H('Exam Strategy','What is the main purpose of a mistake log?','To record each wrong answer with the rule behind it, so you do not repeat it',['To count how many mocks you took','To compare with friends','To impress the interviewer'],'The log turns mistakes into rules you can revise.'),
H('Exam Strategy','You score badly in one mock. What is the most useful reaction?','Spend double the time on review and fix the top three mistake types',['Skip the next mock','Change your whole study plan','Stop revising'],'Review is where the score improves; one mock is a signal, not a verdict.','Medium'),
H('Exam Strategy','For Reasoning puzzles, which habit saves the most time and errors?','Draw the arrangement or table before reading the options',['Solve in your head','Pick the longest option','Skip all puzzles'],'A diagram makes constraints visible and prevents mistakes.'),
H('Exam Strategy','The night before the test, what is the best plan?','Light revision of formula sheets, check documents and sleep early',['Take two full mocks','Learn five new topics','Stay up all night'],'No new topics; rest improves recall and focus.'),
H('Exam Strategy','Why should you carry both the admit card and a photo ID to a test centre?','They are normally checked before you are allowed in',['They are used as rough paper','They replace the CT/DT ID','They are needed only for the interview'],'Identity is verified at entry; follow what your own TCS email says.','Medium'),
H('Exam Strategy','If a Verbal sentence completion has an option you are unsure about, what is the fastest method?','Eliminate options that are clearly wrong, then pick the best of the rest',['Read all four options twice','Always choose option B','Skip all grammar questions'],'You have only 25 seconds, so elimination is the quickest route.'),
H('Exam Strategy','Why is it risky to try a brand-new topic on the last day?','It adds anxiety and rarely sticks',['It is not in the syllabus','It lowers your typing speed','It is banned'],'Revision of known topics is better than new material at the end.'),
H('Exam Strategy','The coding platform allows several languages. Which should you choose?','The one in which you can write correct code fastest',['The newest language','The one your friend uses','Always C'],'Fluency matters more than the language itself.'),
H('Exam Strategy','Before the test, you notice your CT/DT ID is not saved anywhere. What should you do?','Find it in your registration email or NextStep and store it with your documents',['Ignore it','Create a new account','Ask a friend to guess it'],'The reference ID is needed for communication and verification.','Medium')]
# computed strategy
import random
def S_time(r):
    n=r.choice([14,20,25]);m=r.choice([25,30,45]);sec=Fr(m*60,n)
    return Q('Exam Strategy',f'A section has {n} questions in {m} minutes. About how many seconds per question?',fmt(sec)+' s',[fmt(sec+15)+' s',fmt(sec-10)+' s',fmt(Fr(m,n))+' s',fmt(sec+30)+' s'],f'{m} × 60 / {n} = {fmt(sec)} seconds.','Easy')
def S_left(r):
    tot=190;used=r.choice([25,50,75,100,125,165]);return Q('Exam Strategy',f'The full test is 190 minutes in total. You have finished sections worth {used} minutes. How many minutes of testing remain?',f'{tot-used} minutes',[f'{tot-used+10} minutes',f'{tot-used-10} minutes',f'{used} minutes',f'{tot-used+20} minutes'],f'190 − {used} = {tot-used} minutes.','Easy')
def S_split(r):
    a=r.choice([20,25,30,35,40]);return Q('Exam Strategy',f'The coding section is 90 minutes for 2 problems. You spend {a} minutes on the first problem. How many minutes are left for the second problem and review?',f'{90-a} minutes',[f'{90-a+5} minutes',f'{90-a-5} minutes',f'{a} minutes',f'{90-a+15} minutes'],f'90 − {a} = {90-a} minutes.','Easy')
def S_acc(r):
    n=r.choice([20,25]);c=r.choice([12,14,15,16,17,18]);return Q('Exam Strategy',f'You attempted {n} questions in a mock and {c} were correct. What is your accuracy?',f'{fmt(Fr(c*100,n))}%',[f'{fmt(Fr(c*100,n)+5)}%',f'{fmt(Fr(c*100,n)-5)}%',f'{c}%',f'{fmt(Fr(c*100,n)+10)}%'],f'{c}/{n} × 100 = {fmt(Fr(c*100,n))}%.','Easy')
STRATGEN=[S_time,S_left,S_split,S_acc]
# SQL (executed)
def sql_q(r):
    con=sqlite3.connect(':memory:');c=con.cursor()
    c.executescript('create table emp(id int,name text,dept text,salary int,mgr int);')
    depts=['IT','HR','Ops','Sales'];rows=[]
    for i in range(1,r.randint(8,10)+1):rows.append((i,f'E{i}',r.choice(depts),r.choice([30,40,50,60,70,80]),r.choice([None,1,2,3]) if i>3 else None))
    c.executemany('insert into emp values (?,?,?,?,?)',rows)
    tbl='emp(id, name, dept, salary, mgr): '+'; '.join(f'({a},{b},{d},{s},{m if m is not None else "NULL"})' for a,b,d,s,m in rows)
    kind=r.choice(['count_gt','group_max','distinct','null_count','second','order_first','having'])
    if kind=='count_gt':x=r.choice([40,50,60]);q=f'SELECT COUNT(*) FROM emp WHERE salary > {x};'
    elif kind=='group_max':d=r.choice(depts);q=f"SELECT MAX(salary) FROM emp WHERE dept = '{d}';"
    elif kind=='distinct':q='SELECT COUNT(DISTINCT dept) FROM emp;'
    elif kind=='null_count':q='SELECT COUNT(mgr) FROM emp;'
    elif kind=='second':q='SELECT DISTINCT salary FROM emp ORDER BY salary DESC LIMIT 1 OFFSET 1;'
    elif kind=='order_first':q='SELECT name FROM emp ORDER BY salary DESC, id ASC LIMIT 1;'
    else:x=r.choice([1,2]);q=f'SELECT COUNT(*) FROM (SELECT dept FROM emp GROUP BY dept HAVING COUNT(*) > {x});'
    res=c.execute(q).fetchall();ans=res[0][0] if res else 'NULL'
    if ans is None:ans='NULL'
    allc=c.execute('select count(*) from emp').fetchone()[0]
    wr=[ans+1 if isinstance(ans,int) else 'E1',ans-1 if isinstance(ans,int) and ans>0 else 'NULL','NULL' if ans!='NULL' else 0]
    if isinstance(ans,str) and ans.startswith('E'):wr=[x for x in ['E1','E2','E3','E4','E5'] if x!=ans][:3]
    return Q('SQL',f'Table {tbl}\n\nWhat does this query return?\n{q}',ans,wr+[allc,allc-1],f'Run the query on the given rows: the result is {ans}. (COUNT(column) ignores NULLs; WHERE filters rows before grouping; HAVING filters groups.)','Medium')
