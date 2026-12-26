// Original teaching material. CS50P is taught by Harvard University's CS50 team.
// Course outline and assignment names are linked to their official pages.
window.CS50_TRACK = [
{
 title:"Functions and variables", goal:"Turn a small idea into a program that reads, calculates and prints.",
 topics:[
 ["Your first program","Python reads instructions from top to bottom. print shows a value. input pauses and returns text typed by the user.","name = input('Your name: ')\nprint('Hello,', name)","input returns a string even when you type digits."],
 ["Names and types","A variable is a name attached to a value. str holds text, int holds whole numbers and float holds decimals. Convert before doing numeric arithmetic.","boxes = '4'\ncount = int(boxes)\nprint(count + 2)","Adding '4' and '2' joins text. Convert them to numbers to add."],
 ["Functions and arguments","A function groups instructions under a name. Calling it runs the instructions. A parameter is a name in the definition and an argument is the value supplied at the call.","def greet(name):\n    print('Hi,', name)\n\ngreet('Sam')","Indent the body and put the function definition before the call."],
 ["Return values and side effects","return sends a result back to the caller. print displays something. A function can do both, but a displayed value is not automatically a returned value.","def double(n):\n    return n * 2\n\nanswer = double(6)\nprint(answer)","A function without return normally returns None."],
 ["Operators and formatted text","Multiplication uses *, powers use ** and division uses /. An f-string places values inside braces. Comments starting with # explain intent.","price = 12.5\nprint(f'Total: {price * 2:.2f}')","Use parentheses when the order of operations is unclear."]
 ],
 checks:[
 ["What type does input return?","str","int","float","Even numeric-looking input starts as text."],
 ["What does int('7') + 2 produce?","9","72","TypeError","int converts the text to a whole number."],
 ["What sends a result to the caller?","return","print","input","return gives the caller a value."],
 ["What is 3 ** 2?","9","6","8","** raises a number to a power."],
 ["What marks a Python comment?","#","//","<!--","A # starts a comment outside a string."] ],
 practice:["total_cost","Return the total price for a unit price and quantity.",[[[12,3],36],[[2.5,4],10],[[0,7],0]]],
 tasks:[
 ["indoor","Indoor Voice","Text case","What should happen to punctuation when letter case changes?","Look up the behavior of Python string methods in the lecture notes."],
 ["playback","Playback Speed","Text replacement","Think about the difference between a space and other whitespace.","Which string method can replace one substring with another?"],
 ["faces","Making Faces","Text transformations","Consider text with several symbols and text with none.","How could you keep characters that do not match a special symbol?"],
 ["einstein","Einstein","Numeric expressions","Write the scientific formula on paper and identify the units.","Check which Python operator represents a power."],
 ["tip","Tip Calculator","Conversions and money","Which inputs contain currency symbols or percent signs?","Think about converting a percentage to a decimal and formatting money."]
 ]},
{
 title:"Conditionals", goal:"Make decisions using true and false values.",
 topics:[
 ["Branches","An if checks a condition. elif checks another condition only if earlier ones failed. else handles the remaining case.","temperature = 18\nif temperature < 20:\n    print('Cool')\nelse:\n    print('Warm')","Use a colon after each branch and indent its body."],
 ["Comparisons","Use == to compare values, != for different values, and < or >= to compare size. A comparison produces a bool, either True or False.","score = 70\nprint(score >= 60)","A single = assigns a value. It does not compare."],
 ["Combining rules","and requires both conditions to be true. or requires at least one. not reverses a truth value. Parentheses make grouped rules easier to read.","age = 14\nhas_pass = True\nprint(age >= 12 and has_pass)","Check boundary values as well as ordinary values."],
 ["Remainders and match","The % operator gives a remainder. match can select among patterns for one value. For simple ranges, if and elif are often clearer.","n = 11\nprint(n % 2)\n\nmatch 'blue':\n    case 'blue':\n        print('Ocean')\n    case _:\n        print('Other')","A remainder of zero means the number divides evenly."]
 ],
 checks:[
 ["What does 9 % 4 return?","1","2","4","9 is two groups of four plus one."],
 ["When is A and B true?","Both are true","Either is true","Both are false","and needs both conditions."],
 ["Which branch runs when earlier branches fail?","else","def","return","else handles the remaining case."],
 ["What does == do?","Compares values","Assigns a value","Starts a loop","Equality produces a Boolean."] ],
 practice:["shipping","Return 'small' for weight up to 2, 'medium' up to 10, and 'large' above 10.",[[[1],"small"],[[2],"small"],[[10],"medium"],[[11],"large"]]],
 tasks:[
 ["deep","Deep Thought","Boolean alternatives","How many different input forms can represent the same answer?","Consider capitalization when comparing text."],
 ["bank","Home Federal Savings Bank","Ordered branches","Notice that some greeting categories overlap.","Think about leading whitespace and case before comparing."],
 ["extensions","File Extensions","Suffix comparisons","A filename may contain more than one dot.","What should happen if the suffix is unknown?"],
 ["interpreter","Math Interpreter","Operators and conversion","Identify the two operands and the operation separately.","Which input values must become numbers?"],
 ["meal","Meal Time","Ranges","Check times exactly at the edges of each range.","A time contains hours and minutes. How will you compare them consistently?"]
 ]},
{
 title:"Loops", goal:"Repeat work safely with while and for.",
 topics:[
 ["While loops","A while loop repeats while its condition is true. Change something in the loop so it can eventually stop.","count = 3\nwhile count > 0:\n    print(count)\n    count -= 1","A condition that never changes can create an infinite loop."],
 ["For loops and range","A for loop visits items in a sequence. range(n) produces integers starting at zero and stopping before n.","for i in range(3):\n    print(i)","range(3) produces 0, 1 and 2, not 3."],
 ["Strings and lists","A string is a sequence of characters. A list can hold several values. Index zero is the first item. A slice selects a part of a sequence.","word = 'planet'\nprint(word[0:3])\ncolors = ['red', 'blue']\nprint(len(colors))","The ending index of a slice is excluded."],
 ["Dictionaries","A dictionary maps keys to values. Use it for labeled information or counts. get can supply a default for a missing key.","counts = {}\nfor item in ['tea', 'tea', 'milk']:\n    counts[item] = counts.get(item, 0) + 1\nprint(counts)","Accessing a missing key directly can raise KeyError."],
 ["Comprehensions and tuples","A comprehension builds a collection from a loop. A tuple groups values in a fixed sequence. Use a clear loop first if a compact expression is confusing.","squares = [n * n for n in range(4)]\npoint = (2, 5)\nx, y = point","A tuple with one item needs a comma."]
 ],
 checks:[
 ["What does list(range(3)) contain?","[0, 1, 2]","[1, 2, 3]","[0, 1, 2, 3]","The stop value is excluded."],
 ["What does 'cat'[0] return?","c","a","t","Index zero selects the first character."],
 ["Which collection maps keys to values?","dict","tuple","str","Dictionaries associate keys with values."],
 ["What prevents an endless while loop?","A condition that can become false","More print calls","A longer variable name","The loop needs a path to stopping."] ],
 practice:["count_positive","Return how many numbers in a list are greater than zero.",[[[[]],0],[[[-2,0,3,5]],2],[[[1]],1]]],
 tasks:[
 ["camel","camelCase","Character iteration","Watch for transitions between lowercase and uppercase letters.","What output naming style does Python commonly use?"],
 ["coke","Coke Machine","Loop state","What information changes after each accepted coin?","Consider invalid coins and overpayment separately."],
 ["twttr","Just setting up my twttr","Filtering text","Think about characters that should be kept.","Remember uppercase and lowercase vowels."],
 ["plates","Vanity Plates","Validation rules","List each rule from the official prompt separately.","Consider length, character types and the position of digits."],
 ["nutrition","Nutrition Facts","Lookup tables","Which collection pairs a fruit name with a number?","Think about case differences and unknown names."]
 ]},
{
 title:"Exceptions", goal:"Handle unexpected input without crashing.",
 topics:[
 ["Errors and debugging","A syntax error prevents Python from reading code. A runtime exception happens while code runs. A logic bug can give a wrong answer without an exception.","try:\n    print(int('abc'))\nexcept ValueError:\n    print('Please use a number')","Read the last line of a traceback for the exception type."],
 ["Try and except","Put a risky operation inside try. An except block handles a specific exception. Catch the errors you expect so unrelated bugs remain visible.","try:\n    number = int(input('Number: '))\nexcept ValueError:\n    number = 0","Avoid a broad except that hides every problem."],
 ["Else and finally","An else after try runs when no exception occurred. finally runs whether or not an exception occurred, useful for cleanup.","try:\n    n = int('12')\nexcept ValueError:\n    print('Invalid')\nelse:\n    print(n)\nfinally:\n    print('Done')","Keep only the risky operation in the try block when possible."],
 ["Raising exceptions","A function can raise an exception when its input breaks a rule. A caller can catch it. Validate types and ranges before trusting data.","def age(n):\n    if n < 0:\n        raise ValueError('Age cannot be negative')\n    return n","Raising an error communicates failure to the caller."],
 ["End of input","When input ends, Python may raise EOFError. Handle it when reading an unknown number of lines. KeyboardInterrupt is a different event.","try:\n    while True:\n        print(input('Item: '))\nexcept EOFError:\n    print('Finished')","EOF is not an ordinary empty string."]
 ],
 checks:[
 ["Which error can int('abc') raise?","ValueError","ZeroDivisionError","FileNotFoundError","The text cannot be converted to an integer."],
 ["When does try's else run?","When no exception occurs","Only on error","Always","else follows a successful try."],
 ["What does raise do?","Signals an exception","Repeats a loop","Prints automatically","raise starts an exception."],
 ["What can input raise at end of input?","EOFError","IndexError","ImportError","EOFError signals end of input."] ],
 practice:["safe_ratio","Return the ratio for text like '2/5'. Return None for malformed text or a zero denominator.",[[["2/5"],0.4],[["1/4"],0.25],[["1/0"],null],[["oops"],null]]],
 tasks:[
 ["fuel","Fuel Gauge","Input validation","Think about malformed input and division by zero.","Check the meaning of the lower and upper display boundaries."],
 ["taqueria","Felipe’s Taqueria","Repeated input","What event ends the stream of orders?","Consider what to do when an item is unknown."],
 ["grocery","Grocery List","Counts and EOF","How can a collection record repeated items?","Consider capitalization and the order of the final output."],
 ["outdated","Outdated","Date parsing","The input can use more than one date format.","Check invalid month and day cases against the prompt."]
 ]},
{
 title:"Libraries", goal:"Reuse existing code and understand modules, packages and APIs.",
 topics:[
 ["Importing modules","A module contains reusable Python code. import makes a module available. A from import brings a particular name into the current namespace.","import math\nprint(math.sqrt(81))\nfrom random import choice\nprint(choice(['red', 'blue']))","Avoid naming your file after a module you want to import."],
 ["Randomness and statistics","The random module can choose or shuffle values. statistics provides summaries such as the mean. Random results can vary between runs.","import statistics\nprint(statistics.mean([2, 4, 9]))","Do not assume a random choice always produces the same value."],
 ["Command-line arguments","sys.argv is a list of command-line arguments. Its first entry is normally the script name. Check the number of arguments before indexing.","import sys\nif len(sys.argv) > 1:\n    print(sys.argv[1])","An absent argument can cause IndexError."],
 ["Packages and APIs","Packages group modules. Some are installed with pip. An API lets programs exchange data with a service. Network requests can fail and may require a key.","from random import choice\nletters = ['A', 'B', 'C']\nprint(choice(letters))","Never put a private API key in a public repository."],
 ["Slicing and reusable code","A slice selects part of a sequence. You can put your own functions in a module and import them elsewhere. Keep top-level actions separate from reusable definitions.","values = [10, 20, 30, 40]\nprint(values[1:3])\n\nif __name__ == '__main__':\n    print('Run directly')","A slice stop index is exclusive."]
 ],
 checks:[
 ["Which module provides sqrt?","math","random","sys","math contains mathematical functions."],
 ["Where are command-line arguments commonly found?","sys.argv","input.args","math.argv","sys.argv is a list of arguments."],
 ["What does values[1:3] select?","Indexes 1 and 2","Indexes 1 through 3","Only index 3","The stop index is excluded."],
 ["Where should a private API key go?","Outside public source code","In a public README","In a screenshot","Keep secrets out of public files."] ],
 practice:["distance","Return the straight-line distance from the origin to point (x, y). Try using a standard library function.",[[[3,4],5],[[0,0],0],[[0,5],5]]],
 tasks:[
 ["emojize","Emojize","Third-party packages","Which package can translate emoji aliases?","Consider how the package expects input and what it returns."],
 ["figlet","Frank, Ian and Glen’s Letters","Package APIs","Review how a library exposes fonts and rendered text.","Think about where a random choice belongs."],
 ["adieu","Adieu, Adieu","Lists and formatting","How does the output change with one, two or several names?","Look for a readable way to join a list."],
 ["game","Guessing Game","Random and loops","What state must remain the same while a player guesses?","Consider invalid input and the stopping condition."],
 ["professor","Little Professor","Random practice","Separate generating questions from checking responses.","Review retry limits and score tracking in the prompt."],
 ["bitcoin","Bitcoin Price Index","HTTP APIs","Identify what the API needs and what data it returns.","Think about failed requests and numeric formatting."]
 ]}
];
