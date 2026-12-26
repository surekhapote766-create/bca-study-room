registerCourse({id:"math",name:"Foundations of Applied Mathematics I",short:"Mathematics",course:4139,description:"Models, spreadsheets and data explained with numbers and pictures."},[
[1,"Mathematics in real life","See how mathematics describes movement, change and everyday decisions.",[
 ["The course roadmap","Applied mathematics uses numbers, symbols and graphs to explain real situations. This course moves from models and computational tools to data, functions and equations. Start by naming the quantities and their units.","A bus travels 120 km in 2 hours. Its average speed is distance ÷ time = 60 km/h."],
 ["Variables and relationships","A variable is a name for a quantity that can change. An equation shows how quantities are related. Decide which values you know and which value you want to find.","If a notebook costs ₹30, the cost of n notebooks is C = 30n. For n = 4, C = ₹120."],
 ["Motion and rates","A rate compares two quantities with different units. Speed measures distance per unit of time. Acceleration measures how quickly velocity changes.","A bicycle goes from 2 m/s to 8 m/s in 3 seconds. Its average acceleration is (8 − 2) ÷ 3 = 2 m/s²."],
 ["Graphs tell a story","A graph places an input on the horizontal axis and an output on the vertical axis. A straight rising line can show a constant rate of change.","For distance d = 5t, points at t = 0, 1 and 2 seconds are (0,0), (1,5) and (2,10)."],
 ["Check a model","A model simplifies reality. Check units, test a small input and compare the answer with the situation. Real travel may include stops even when a simple model assumes constant speed.","A model predicts 30 km in 30 minutes at 60 km/h. If the bus stops, the actual distance can be smaller."]
],[
 ["What is the average speed for 120 km in 2 hours?","60 km/h","240 km/h","118 km/h","Divide distance by time."],
 ["If C = 30n, what is C for n = 4?","₹120","₹34","₹26","Multiply 30 by 4."],
 ["What does a variable represent?","A quantity that can change","A fixed unit only","A graph title","Variables stand for quantities."],
 ["Velocity changes from 2 to 8 m/s in 3 s. What is average acceleration?","2 m/s²","6 m/s²","10 m/s²","Subtract the velocities and divide by 3."],
 ["Which axis usually holds the input?","Horizontal","Vertical","Neither","The input usually goes on the horizontal axis."],
 ["For d = 5t, what is d at t = 2?","10","7","2.5","Substitute 2 for t."],
 ["Why check units?","To make the calculation meaningful","To make every result larger","To remove the need for a rule","Units show what a number measures."],
 ["What should you do after predicting with a model?","Compare with observations","Assume it is always exact","Ignore the assumptions","Real situations can differ from the model."]
]],
[2,"Mathematical models","Turn a real situation into a rule you can test.",[
 ["Inputs and outputs","A model describes a situation using selected quantities. Inputs go into a rule and outputs come out. Choose units before calculating.","A box is 4 cm long, 3 cm wide and 2 cm high. Its volume is 4 × 3 × 2 = 24 cm³."],
 ["Growth has limits","A logistic model describes growth that slows as a population approaches a limit called carrying capacity. The limit is a model assumption.","A pond can support about 100 fish in a simple model. Starting at 20, the population can grow quickly and then level off."],
 ["A ball in flight","A thrown ball moves forward while gravity changes its vertical speed. The ideal model ignores air resistance.","A ball thrown upward at 10 m/s takes about 1.02 s to reach its highest point when gravity is 9.8 m/s²."]
],[
 ["What is the volume of a 2 × 3 × 4 cm box?","24 cm³","9 cm³","12 cm³","Multiply all three dimensions."],
 ["What does carrying capacity mean?","The model's population limit","The starting population","The speed of a ball","It represents the limit the environment can support in the model."],
 ["What pulls a ball downward?","Gravity","Its horizontal speed","The box volume","Gravity changes vertical speed."],
 ["If distance between two masses doubles, gravitational force becomes…","One quarter","Twice as large","Half as large","The force is proportional to 1 divided by distance squared."],
 ["At fixed temperature and amount, squeezing an ideal gas makes pressure…","Rise","Fall","Stay zero","Pressure and volume vary inversely in this situation."],
 ["What should you do after making a prediction?","Compare it with observations","Assume it must be exact","Remove all units","Checking observations helps improve the model."],
 ["Why can an ideal ball model differ from a real throw?","It may ignore air resistance","Gravity stops acting","The ball has no position","Real air resistance changes the motion."]
]],
[3,"Python and Colab","Use text cells to explain and code cells to calculate.",[
 ["Notebook cells","A notebook contains text cells and code cells. Run code from top to bottom so earlier variables are available.","Set n = 5 in one cell. In the next cell, print(n * n) displays 25."],
 ["Python arithmetic","Use * for multiplication, / for division and ** for powers. Parentheses group calculations.","The expression (10 - 2) * 3**2 gives 8 × 9 = 72."],
 ["Loops and checks","A loop repeats instructions. Fibonacci numbers add the previous two values. A prime has exactly two positive factors.","Starting with 0 and 1 gives 0, 1, 1, 2, 3, 5. The number 91 is not prime because 7 × 13 = 91."]
],[
 ["What does 2 + 3 * 4**2 equal?","50","80","26","Calculate 4² first, then multiply by 3 and add 2."],
 ["Which operator means power in Python?","**","^","//","Python uses ** for exponentiation."],
 ["What is the next term after 0, 1, 1, 2, 3?","5","4","6","Add 2 and 3."],
 ["Which cell is best for an explanation?","A text cell","A code cell only","A cell with no content","Text cells can contain headings and explanations."],
 ["Which factor proves 91 is not prime?","7","2","5","91 divided by 7 is 13."],
 ["Why might a notebook report that n is undefined?","The cell defining n has not run","Python cannot store numbers","Multiplication is always invalid","Run the definition before using the variable."],
 ["What are the roots of x² − 5x + 6 = 0?","2 and 3","1 and 6","−2 and −3","The expression factors as (x − 2)(x − 3)."]
]],
[4,"Excel and data tools","Build a worksheet, copy formulas and read charts.",[
 ["Cells and references","A cell address combines a column letter and row number. A dollar sign locks the part of a reference that should not move.","Copy =B2*$D$1 down one row. It becomes =B3*$D$1 because D1 stays fixed."],
 ["Model in a sheet","Keep fixed settings in separate cells and put time values in a column. Fill the formula down to calculate each time step.","For a population starting at 20, check that the formula returns 20 at time zero before filling more rows."],
 ["Clean and plot","Check headings, units and missing values before calculating. Use AVERAGE or MEDIAN for a summary and an XY chart for numeric time values.","For 2, 3, 4, 5, 36, the mean is 10 and the median is 4. The large value raises the mean."]
],[
 ["Which reference stays fixed when copied?","$D$1","D1","D2","Both the column and row are locked."],
 ["What does =B2*$D$1 become one row down?","=B3*$D$1","=B3*$D$2","=B2*$D$1","The relative reference moves, while $D$1 stays fixed."],
 ["What is the median of 2, 3, 4, 5, 36?","4","10","5","The middle value in the sorted list is 4."],
 ["What should you check before treating a blank as zero?","Whether it means missing data","Whether the sheet is colorful","Whether the font is bold","A missing observation may have a different meaning from zero."],
 ["Which chart suits uneven numeric time gaps?","XY scatter","Pie chart","Word cloud","An XY chart uses numeric positions on both axes."],
 ["What does XLOOKUP help you do?","Find a matching value in a table","Change every font","Turn a file into a video","It finds a key and returns a corresponding value."],
 ["How does a spreadsheet formula usually begin?","=","#","@","The equals sign tells the sheet to calculate."]
]],
[5,"Describing and plotting data","Read tables and graphs about daylight and moon phases.",[
 ["Record observations","Give each observation a date, location and unit. This makes comparisons easier.","A table can record London on January 1 with daylight measured in hours."],
 ["Read a graph","An independent variable is the input used to organize a plot. The dependent variable is the value being described.","Plot date on the horizontal axis and daylight hours on the vertical axis. A higher point means a longer day."],
 ["Patterns and range","Range is the largest value minus the smallest. Moon illumination rises and falls in a repeating cycle.","If daylight varies from 8 to 16 hours, its range is 8 hours. A lunar cycle averages about 29.5 days."]
],[
 ["What belongs on the horizontal axis for daylight over time?","Date","Daylight hours","City color","Time is the input in this plot."],
 ["What is the range of 8, 12 and 16 hours?","8 hours","12 hours","24 hours","Subtract 8 from 16."],
 ["Which location often has less seasonal daylight variation?","Near the equator","Far north","Every location is identical","Latitude affects the size of seasonal changes."],
 ["Why use the same dates when comparing cities?","To make a fair comparison","To remove all units","To guarantee equal day length","Matching dates helps separate location effects from seasonal effects."],
 ["A full moon appears relatively bright because…","More of its lit side is visible","The Moon makes its own light","It becomes larger every month","The visible fraction of the sunlit half changes."],
 ["What does a point higher on a daylight graph mean?","More daylight hours","A later date","A larger city","The vertical axis represents duration."],
 ["What is a useful unit for day length?","Hours","Kilograms","Meters per second","Day length is a duration."]
]],
[6,"Totals, changes and slope","Connect daily changes to cumulative totals.",[
 ["Cumulative counts","A cumulative total adds all counts up to a point. Subtract yesterday's total from today's to find the change.","A total rises from 110 to 130. The change is 20."],
 ["Slope","Slope measures change in the vertical value divided by change in the horizontal value. A steep line changes quickly.","A total rises from 100 on day 1 to 160 on day 4. Average slope is 60 ÷ 3 = 20 per day."],
 ["Types of variables","Discrete variables have countable values. Continuous measurements can vary across an interval even if a table rounds them.","The number of people is discrete. A journey lasting 2.5 hours is continuous."]
],[
 ["A total rises from 240 to 285. What is the change?","45","525","35","Subtract 240 from 285."],
 ["What does a flat cumulative line mean?","Little or no increase","The total must be zero","The total is falling quickly","A flat section has slope near zero."],
 ["What is the average change from 100 to 160 over 3 days?","20 per day","60 per day","3 per day","Divide the change of 60 by 3 days."],
 ["Which is a discrete variable?","Number of students","Exact time taken","Temperature","A student count is a whole number."],
 ["A straight rising cumulative line has…","Constant increments over equal intervals","Increasing increments every day","No total","A constant slope gives equal changes over equal time steps."],
 ["What can distort historical daily case counts?","Reporting delays and corrections","The use of a graph alone","Writing a date","Reported data can be revised or delayed."],
 ["Which is continuous?","A duration of 2.5 hours","A count of 12 people","A count of 3 books","Duration can take fractional values."]
]]
]);
