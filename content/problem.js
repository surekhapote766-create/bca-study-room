registerCourse({id:"problem",name:"Problem Solving and Algorithmic Thinking",short:"Problem Solving",course:4141,description:"Break problems into steps and practice Python with strings and lists."},[
[1,"From problems to Python","Learn what programs do and turn a simple problem into clear steps.",[
 ["Computers and programs","A computer follows instructions. A program is a set of instructions written in a programming language. Python is a language that can express calculations and decisions.","A program can take two prices, add them and display the total."],
 ["Understand the problem","Identify the input, the required output and any rules. Break a large task into smaller parts. Check a simple case before writing code.","For a rectangle, the inputs are length and width. The output is area. Multiply length by width."],
 ["Write an algorithm","An algorithm is a clear sequence of steps for solving a problem. Write the steps in ordinary words or pseudocode. Test them with an example and an edge case.","To find the larger of 4 and 9, compare them, choose 9 and return it. If both are equal, either value is the maximum."],
 ["Translate to Python","A program expresses the algorithm in code. Use = to assign a value and print() to display it. Parentheses group calculations.","For length = 4 and width = 3, area = length * width gives 12. print(area) displays 12."],
 ["Run, check and fix","Run code in a Python interpreter or notebook. A syntax error means the code cannot be read. A logic error can produce the wrong answer even if the code runs. Test expected results.","If a program adds 4 + 3 for area, it prints 7. Change + to * and check that the result is 12."]
],[
 ["What is an algorithm?","A sequence of steps","A computer screen","A file extension","An algorithm describes how to solve a task."],
 ["What is the output of a rectangle-area task?","The area","The length alone","The unit name alone","The required result is the area."],
 ["Which Python function displays a value?","print()","displayed=","output:","print() writes a value to the output."],
 ["What does x = 5 do?","Assigns 5 to x","Tests whether x equals 5","Adds 5 to x","A single equals sign assigns a value."],
 ["What is 4 * 3 in Python?","12","7","43","The asterisk means multiplication."],
 ["Code runs but gives the wrong answer. What might be wrong?","The logic","The screen size","The file colour","A logic error changes the result."],
 ["What should you identify before coding?","Inputs and desired output","Only the font","Only the file name","The task defines what the code needs to do."],
 ["What is a good way to test an algorithm?","Trace it with small examples","Skip checking results","Change every step at once","Small examples reveal mistakes."]
]],
[2,"Python expressions and errors","Read expressions, choose valid names and fix syntax errors.",[
 ["Names and values","A variable is a name for a value. Python names can contain letters, digits and underscores, but cannot start with a digit or be a keyword.","score_1 = 8 is valid. 1score = 8 is not a valid assignment."],
 ["Operator order","Python evaluates parentheses and powers before multiplication and addition. Comparisons produce True or False.","2 + 3 * 4 gives 14. (2 + 3) * 4 gives 20."],
 ["Read an error","A syntax error means the code cannot be parsed. Read the line number, then check punctuation and spelling.","print('hello' is missing a closing bracket. Add ) to complete it."]
],[
 ["Which is a valid Python name?","total_1","1total","total@","Names cannot start with a digit or contain @."],
 ["What is 2 + 3 * 4?","14","20","24","Multiplication happens before addition."],
 ["What is (2 + 3) * 4?","20","14","9","The parentheses are evaluated first."],
 ["What does == test?","Equality","Assignment","Division","Double equals compares two values."],
 ["What does = do in total = 8?","Assigns 8 to total","Compares two values","Prints 8","A single equals sign assigns a value."],
 ["What is a likely cause of SyntaxError?","A missing closing bracket","A slow computer","A large number alone","The parser needs valid Python syntax."],
 ["What is 3**2?","9","6","5","The operator raises 3 to the second power."]
]],
[3,"From a problem to an algorithm","Translate a word problem into inputs, steps and outputs.",[
 ["Identify the input","An algorithm is a sequence of steps for a task. First identify the values you are given and the result you need.","For a taxi fare, input might be distance and output might be total cost."],
 ["Use integer operations","Python // divides and rounds down to the nearest integer. The % operator returns the remainder. These help with groups and cycles.","17 // 5 is 3 and 17 % 5 is 2. Three full groups leave two items."],
 ["Trace the steps","Test an algorithm with a small example. Write down the value after each step and check boundary cases.","A jump rule moves 4 units right three times. Starting at 0, positions are 0, 4, 8, 12."]
],[
 ["What is an algorithm?","A sequence of steps","A screen type","A single file extension","An algorithm gives steps to solve a task."],
 ["What is 17 // 5?","3","2","3.4","Floor division gives 3 for these positive integers."],
 ["What is 17 % 5?","2","3","5","17 = 3 × 5 + 2."],
 ["Starting at 0, move 4 units three times. Where are you?","12","7","16","Add 4 three times."],
 ["What should you identify before coding?","Inputs and desired output","Only the font","The final slide color","The task defines what the algorithm must do."],
 ["Why trace a small example?","To check each step","To avoid testing","To change the input format","A trace reveals mistakes in intermediate values."],
 ["What is 8 % 2?","0","4","2","Eight divides evenly by two."]
]],
[4,"Strings and characters","Work with text one character at a time.",[
 ["Indexing","A string is a sequence of characters. Python starts indexing at 0. Negative indexes count backward from the end.","For word = 'code', word[0] is 'c' and word[-1] is 'e'."],
 ["Slicing","A slice takes part of a string. The start is included and the stop position is excluded.","For 'planet', text[1:4] gives 'lan' when text is 'planet'."],
 ["Character codes","Characters can be represented by numeric code points. Python ord gives the code point of one character, and chr converts back.","ord('A') is 65 and chr(65) is 'A'. Strings cannot be changed in place."]
],[
 ["What is the first index in a Python string?","0","1","−1","Python uses zero-based indexing."],
 ["For 'code', what is word[-1]?","e","c","d","Index −1 selects the last character."],
 ["For 'planet', what is text[1:4]?","lan","lane","pla","Indexes 1, 2 and 3 are included."],
 ["What does len('cat') return?","3","2","4","The string has three characters."],
 ["What does ord('A') return?","65","64","A","ord returns the numeric code point."],
 ["Can you assign directly to word[0] when word is a string?","No","Yes","Only for vowels","Strings are immutable; create a new string."],
 ["What does 'ab' + 'cd' produce?","abcd","ab cd","4","The + operator joins strings."]
]],
[5,"Solving string questions","Scan text and decide what condition must hold.",[
 ["Scan each character","A loop can inspect a string one character at a time. Decide what makes a character acceptable before writing the loop.","To check whether 'aei' contains only vowels, inspect a, e and i. All pass."],
 ["Stop on failure","For an all-characters condition, one failure is enough to answer no. If the loop finishes without a failure, answer yes.","For 'aeb', b is not a vowel. The result is NO."],
 ["Test edge cases","Try a normal case, a failing case and a boundary case. State how the problem treats uppercase letters and empty text.","If uppercase vowels are allowed, convert the text to lowercase before checking."]
],[
 ["For an only-vowels check, what happens with 'aeb'?","NO","YES","It has no letters","The character b is a consonant."],
 ["For an only-vowels check, what happens with 'eei'?","YES","NO","It is an integer","Every character is a vowel."],
 ["When can you stop an all-vowels check early?","When a consonant is found","At the first vowel","Only after sorting","A single failure makes the all-vowels condition false."],
 ["How can you handle uppercase and lowercase alike?","Convert to lowercase","Remove every letter","Use len only","Normalizing case makes comparison consistent."],
 ["What does an empty string require?","A rule from the problem statement","Always a crash","Always one vowel","Boundary behavior should match the stated specification."],
 ["What is a useful test case for a vowel checker?","A string with one consonant","Only a very long vowel string","No test cases","A failing case checks that the rejection works."],
 ["Which loop approach checks each character?","for ch in text","print(text) only","text = 0","A for loop can visit characters in order."]
]],
[6,"Lists and mutable data","Store a sequence and update its items safely.",[
 ["Lists and indexes","A list can hold an ordered collection of values. Like strings, lists use indexes beginning at 0.","For scores = [4, 7, 9], scores[1] is 7."],
 ["Changing a list","Lists are mutable. Assigning to an index changes that item. append adds an item at the end.","After scores[1] = 8, the list becomes [4, 8, 9]."],
 ["Lists and strings","A string cannot be changed at one index. To change its text, build a new string. Lists can be changed directly.","For word = 'cat', word[0] = 'b' fails. Use 'b' + word[1:] to make 'bat'."]
],[
 ["What is [4, 7, 9][1]?","7","4","9","Index 1 selects the second item."],
 ["What does list.append(x) do?","Adds x at the end","Removes the first item","Sorts the list","append adds one item to the end."],
 ["What follows scores[1] = 8 for [4, 7, 9]?","[4, 8, 9]","[8, 7, 9]","[4, 7, 8]","Index 1 is the second position."],
 ["Which is mutable?","A list","A string","An integer","A list can be changed in place."],
 ["What happens if you assign to word[0] for a string?","A TypeError","The string changes","A new list appears","Strings do not support item assignment."],
 ["For word = 'cat', what is 'b' + word[1:]?","bat","bcat","bc","word[1:] is 'at'."],
 ["What is len([2, 4, 6])?","3","6","2","There are three items."]
]]
]);
