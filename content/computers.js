registerCourse({id:"computer",name:"Computer Essentials",short:"Computer Essentials",course:4140,description:"Understand processors, storage, operating systems and binary numbers."},[
[1,"Computer history and hardware","Explore how computers developed and how their main parts work together.",[
 ["How computers developed","Early computers used large electrical components such as vacuum tubes. Transistors made circuits smaller and more reliable. Integrated circuits put many components on a chip, and microprocessors put CPU functions on a chip.","A room-sized early computer could do calculations that a small modern device can perform much faster."],
 ["Input, processing and output","Input devices send data into a computer. The CPU follows instructions to process it. Output devices present results. Storage keeps data for later.","When you type a name, the keyboard sends input, the CPU processes the program instructions and the screen shows the name."],
 ["Memory types","RAM holds programs and data currently in use. It normally loses its contents when power is off. ROM or firmware storage holds important startup instructions. Cache keeps frequently needed data close to the CPU.","Opening a browser uses RAM. Turning off the computer clears that working memory, but saved files remain in storage."],
 ["Secondary storage","HDDs store data on rotating magnetic platters. SSDs use flash memory and have no moving read heads. USB drives and optical discs are other ways to keep or move files.","An SSD can start an application quickly because it can access data without moving a mechanical head."],
 ["Choose the right part","A computer needs memory for active work and storage for saved files. More RAM can help when many apps run at once. More storage gives room for more files.","If your drive has free space but many open apps make the computer slow, RAM may be the limiting resource."]
],[
 ["Which component executes program instructions?","CPU","Keyboard","Monitor","The CPU processes instructions."],
 ["Which is an input device?","Keyboard","Monitor","Speaker","A keyboard sends data into the computer."],
 ["Which memory normally loses data when power is off?","RAM","SSD","HDD","RAM is volatile."],
 ["What did transistors help improve?","Circuit size and reliability","Screen brightness only","Internet speed alone","Transistors replaced larger, less reliable components."],
 ["Which storage device has rotating platters?","HDD","SSD","RAM","An HDD uses moving magnetic platters."],
 ["What does cache help do?","Keep frequently needed data close to the CPU","Store printed pages","Display images","Cache reduces the time to access useful data."],
 ["Which device provides visual output?","Monitor","Mouse","Microphone","A monitor displays information."],
 ["Where is a saved file usually kept after shutdown?","Secondary storage","RAM only","CPU registers only","Storage retains files without power."]
]],
[2,"Processors and storage","Meet the parts that run instructions and keep data.",[
 ["Inside a processor","A processor executes instructions. The arithmetic logic unit performs calculations and logical tests. Registers hold very small pieces of working data.","To add 3 and 5, the processor can load values into registers, add them and store the result."],
 ["Memory hierarchy","Registers and cache are fast and small. RAM holds active work. Secondary storage keeps files after power is off.","An open document uses RAM. Saving it writes a copy to storage."],
 ["Storage choices","An HDD uses moving magnetic parts. An SSD stores data in flash memory without moving heads. Both can keep files without power.","An SSD often opens scattered files faster because it does not wait for a moving read head."]
],[
 ["Which part performs arithmetic and logical tests?","ALU","Monitor","Keyboard","The arithmetic logic unit handles those operations."],
 ["Which memory usually loses its contents when power is off?","RAM","SSD","HDD","RAM is volatile working memory."],
 ["Which device uses flash memory?","SSD","A magnetic tape","A spinning HDD platter","An SSD stores data in flash chips."],
 ["Which is generally smallest and closest to the CPU?","Registers","An external HDD","A DVD","Registers hold tiny amounts of immediately useful data."],
 ["Why save a document to storage?","To keep it after power is off","To make RAM permanent","To increase the screen size","Secondary storage is nonvolatile."],
 ["What can slow an HDD when reading scattered files?","Moving the read head and waiting for rotation","A lack of electricity in flash","The file name length alone","Mechanical positioning takes time."],
 ["What is a processor instruction?","A command for the CPU","A type of monitor","A folder icon","The CPU follows encoded instructions."]
]],
[3,"Operating systems","Explore the software that manages a computer.",[
 ["The OS as a manager","An operating system manages hardware and provides services to programs. It helps share memory, files and processor time.","When you open a browser, the OS gives it memory and schedules its work."],
 ["Files and devices","The OS organizes files in folders and uses drivers to communicate with hardware. A driver translates requests for a device.","A printer driver helps the OS send a document to a printer."],
 ["Background work","Background services can run without a window. They may handle networking, logging or updates. A process is a running program instance.","A network service can keep working while you type in another app."]
],[
 ["What is a central job of an OS?","Manage hardware and program resources","Replace the CPU","Only display wallpaper","The OS coordinates resources and services."],
 ["What helps the OS communicate with a printer?","A driver","A spreadsheet chart","A text heading","Drivers provide device-specific communication."],
 ["What is a process?","A running program instance","A folder name","A power cable","The OS tracks running program instances as processes."],
 ["What does scheduling share?","Processor time","Screen brightness","File names","The scheduler chooses which runnable work gets CPU time."],
 ["Can a background service run without a visible window?","Yes","No","Only when a printer is attached","Services often work without a user-facing window."],
 ["Which is a file organization tool?","Folders","The ALU","A CPU register","The OS organizes files into folders."],
 ["Which is an example of background work?","Network logging","Drawing a handwritten note","Unplugging a cable","A service can record network events while other apps run."]
]],
[4,"Program execution","Follow instructions from memory to the processor.",[
 ["Fetch, decode, execute","The CPU fetches an instruction from memory, decodes its meaning and executes the operation. The cycle repeats.","An add instruction can be fetched, recognized as addition and then used to add two values."],
 ["Instruction fields","An instruction can contain an opcode and information about operands. The opcode says what action to perform.","In a simple teaching instruction ADD A, B, ADD is the operation and A and B identify operands."],
 ["Number bases","Binary uses digits 0 and 1. Hexadecimal uses 0–9 and A–F. One hex digit represents four binary bits.","Binary 1111 is decimal 15, which is hex F. Binary 11111111 is hex FF or decimal 255."]
],[
 ["What happens during fetch?","The CPU gets an instruction","The CPU prints a page","The OS deletes a file","Fetch retrieves the next instruction."],
 ["What does an opcode describe?","The operation","The monitor size","The file extension","An opcode identifies an action such as addition."],
 ["What is binary 1111 in decimal?","15","8","12","The place values are 8 + 4 + 2 + 1."],
 ["How many bits match one hex digit?","4","2","8","Four bits have 16 possible combinations."],
 ["What is hex F in decimal?","15","16","10","Hex digits A through F represent 10 through 15."],
 ["Which step interprets an instruction?","Decode","Fetch","Save","Decoding identifies the operation and operands."],
 ["What is hex FF in decimal?","255","256","15","F × 16 + F is 240 + 15."]
]],
[5,"Binary arithmetic","Add and subtract bits and recognize number limits.",[
 ["Binary addition","Binary place values double as you move left. The rules include 1 + 1 = 10 in binary, so write 0 and carry 1.","Binary 11 + 01 = 100. In decimal this is 3 + 1 = 4."],
 ["Signed numbers","Two's complement represents signed integers with a fixed number of bits. To negate a bit pattern, flip each bit and add one within that width.","With 4 bits, +3 is 0011. Flip to 1100 and add 1 to get 1101, which represents −3."],
 ["Overflow and underflow","A fixed width limits the values a signed number can represent. Signed overflow occurs when a result is outside that range.","Four-bit two's complement covers −8 through 7. Adding 7 and 1 cannot be represented in that range."]
],[
 ["What is binary 1 + 1?","10","1","11","Write 0 and carry 1."],
 ["What is binary 11 + 01?","100","10","111","Three plus one equals four."],
 ["How do you negate a two's complement pattern?","Flip bits and add one","Flip bits only","Add a zero","The flip-and-add-one rule gives the additive inverse at fixed width."],
 ["What is the signed 4-bit range?","−8 to 7","0 to 15","−4 to 4","Four-bit two's complement uses one sign bit and three remaining bits."],
 ["What represents −3 in four-bit two's complement?","1101","1011","0011","Flip 0011 to 1100, then add 1."],
 ["Does 7 + 1 fit in signed four-bit two's complement?","No","Yes","Only in decimal","The result 8 exceeds the largest value, 7."],
 ["What is binary 1000 as an unsigned number?","8","4","16","The leftmost place has value 8."]
]]
,
[6,"Revision: computer systems","Optional mixed practice using the earlier computer lessons.",[
 ["Follow the data","The CPU processes instructions while RAM holds active data. Storage keeps files when power is off.","Opening a saved photo loads data from storage into memory."],
 ["Operating systems","An operating system manages resources and provides services to programs.","When two apps run, the operating system helps share processor time."],
 ["Check the bits","Use powers of two to convert binary to decimal. Fixed-width signed numbers have limited ranges.","Binary 101 is 4 + 0 + 1, which equals 5."]
],[
 ["What holds active program data?","RAM","A powered-off SSD only","A monitor","RAM holds active work."],
 ["What manages running programs?","An operating system","A printer","A file name","The operating system manages resources."],
 ["What is binary 101 in decimal?","5","3","6","Four plus one equals five."],
 ["Which storage has moving parts?","HDD","SSD","RAM","An HDD uses rotating platters."],
 ["What is binary 1 + 1?","10","1","11","The sum is two, written 10 in binary."],
 ["What is the signed 4-bit range?","−8 to 7","0 to 15","−4 to 3","Four-bit two's complement ranges from −8 to 7."]
]]
]);
