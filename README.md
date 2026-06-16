## ERRORS

*Error* 1;
npm run dev - Missing 'dev' script

error: npm cannot find dev script in package.json
cause: I tried running npm run dev but no 'dev' script is defined

quick fix: 
    1.check available scripts by : npm run 
    2.add to 
        package.json 
                "scripts": {
                "dev": "nodemon server.js"
         }
    3. run directly node server.js

common backend scripts 
    npm start -start the server
    ```npm run dev runs with auto start


// BUG: Cannot use import statement outside a module

**what:** Using `import express from 'express' ` in Node.js but it doesnot recognize es module

**why:** Node.js treats files as CommonJS by default, not Es modules
**Fix:** add "type":"module " in package.json

// BUG: confusion : when we create api crud methods we response something successfully but the default become get and we couldnot access the others? why?

// BUG: PUT/DELETE methods are not working, only GET works

// *why*: default method is GET , Other methods(put,delete,post) need explicit handling 

// FIX: use tool that supports other methods
    - Postman/ Isomnia (testing)
    - Frontend fetch with method: 'PUT'
    - HTML forms only do GET/POST, not PUT/DELETE

// BUG: in notesRouter.js file , we created an instance of router = express.Router() but we do the methods by app.get() it create 2 error 
    1. app not defined 
    2. we use app instead of router 
*SOLUTION:  we instance app = express() but since we are assigning router to express.Router() we change the app.get , app.post to router.get and router.post and then finally we export the router which hold all the methods we created and then we remove app instance since it is not doing anything*



// BUG: line 7 /* the problem with this crud is all the times we are repeating /api/notes path but we can use it once and we can do just the next pages we can do that  */


// TODO: first "we import express , then we assign the express function to app variable and we listen for app to run"

// TODO: second: "we created a simple get api that sends back with status of 200 the message is "You get something from api "" 

// TODO: third: "we complete all the REST api methods in this app" 

// HACK: what we do is when the user visits the methods get, post, put and delete we donot do any calculation we just send a message to a user nothing else nothing validation any data can work 

// TODO: fifth: we move crud methods to routes folder because we want manageblity. after that we make all the app.get methods to router.get method  
// TODO: sixth: we move the logic from routes to the controllers and export each one of them 

// HACK: best practice is to store routes controllers in a src folder 
// TODO: we create an config folder and we connect to the mongodb 
// TODO: we create .env file and we store our mongodb_Uri the url and we install the package called dotenv to able to use it  which allows get access to environment variable and we use dotenv.config() in server.js to access it and we use process.env.MONGODB_URI in db.js file.

// TODO: 7: we store the port also 

// BUG: Your MongoDB Atlas cluster is rejecting the connection because your current IP address is not whitelisted in the cluster's network access settings.

// HACK: because we donot connect to the internet 

// HACK: what in server.js what we do is 
    1.before going to routes we have to connect to db
    2. before to connect to db we have to store secret key in .env file 
    3. before accessing .env file we have to store it in dotenv file 
    4. we should call the db uri in the db connection and the port in the server.js 
    5. we create app and we listen for something 

// HACK: I HAVE TO TRAIN CREATING DATABASES IN MONGODB ATLAS (tommorow);

// TODO: we create a models file and we create a schema inside it that requires title and description both must be String and required , and the createdAt and updatedAt we create both of them by using timestamps a

// TODO: after creating the schema we create the model to use the schema so now we can the model to create update delete a specific infromation from our databases by using the blupring noteSChema. finally we export the model

// TODO: we go to the first controller called getAllNotes() and then we delete what is insdie we implement try and catch block inside that since we want to find all the available files in the database we get all of them by using the model Note and we respond the responseded notes as a json format to the front . in the error handling we tell the exact error  and where that happen and then we responded some json that says "Internal server error";


## Mongoose Model Error
// BUG: Error: TypeError: 2nd argument to 'Model' constructor must be a POJO or string, not a schema

What vs Error:

What you wrote: mongoose.Model() (capital M)

Error expects: mongoose.model() (lowercase m)

Why: mongoose.Model() is an internal constructor that doesn't accept schemas. mongoose.model() is the correct public method for creating models from schemas.

Solution: Change mongoose.Model() to mongoose.model()

// TODO: we create a a post and defining also the error the thing is if the user doesnot give content  it through an error not server error , and I miss the curly barces when i give the title and the notes to the Note model and I forot to await it and then reponse will be happen

// TODO: now we create an update function  and I completed all of the things by myself all of the crud and i also add a single file get request. and at the end i put _ in the arguments where we donot use thme part 

// HACK: controller <- model <- routes <- app.use() <-   connectDB <- dotenv  

// BUG: Error at createNote controller  TypeError: Cannot destructure property 'title' of 'req.body' as it is undefined.

// TODO: because we donot set express to use json 

// BUG: MissingSchemaError: Schema hasn't been registered for model "[object Object]".
Use mongoose.model(name, schema);

// HACK: this happens when we do not give both the name or the schema in mongoose.model when we create a model.



// without read only token 
UPSTASH_REDIS_REST_URL="https://advanced-bedbug-117155.upstash.io"
UPSTASH_REDIS_REST_TOKEN="gQAAAAAAAcmjAAIgcDFmNjE0NzExODRkM2E0NmZiOGQ5YzgwYjFiNjUyOTEwNw"

with read only token 
UPSTASH_REDIS_REST_URL="https://advanced-bedbug-117155.upstash.io"
UPSTASH_REDIS_REST_TOKEN="ggAAAAAAAcmjAAIgcDFFrNCetl6xjB2xPrl-y47pKJ852iaHuJyy-yJV3-LSpA"