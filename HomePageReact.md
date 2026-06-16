import useEffect and useState from react 
import toast from *react-hot-toast* for messages 
import axios for fetching from *axios*

import the NavBar component from *components* folder 
import rateLimitedUi from *components* 
import the NoteCard from *components*

1. create a variable for rateLimited and value false 
2. set the notes value empty array 
3. set the loading value to true 

we use useEffect and i always has a function to run inside the function we have another fetchNotes function to fetch notes from the database and inside that we have try and error block 
and start the useEffect which inside there is a function that fetches a data by using axios and then console.log the data 

after that we get the data we set the notes to be the value of the database 
and then we also make the rateLimit to false 

in the error part we console.log the error 

and we check if the error respnse is 429 and if that is true we make the ratelimit to be true if not or it is just error we make the toast to say *failed to laod notes* and 
finally we make the loading to false 