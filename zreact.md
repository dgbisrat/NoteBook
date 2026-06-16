npm create vite@latest -y => for setup 
npm i react-hot-toast for notification
npm i react-router => for navigation

and we embeded the app with BrowserRouter and we import BrowserRouter from react-router 

// then we create pages folder and inside that we create 3 files NoteDetailPage.jsx , CreatePage.jsx and HomePage.jsx

// we go to in the app and we delete "app" text from the div and inside the dive we import Routes from react router and inside Routes we write Route and for it attribute we give path to home page and other pages and we do also for the left 2 pages 

// next we go to react-hot-toast for notification and we run some react-hot-toast in the terminal and we use <Toaster> to use in our code 

// then we go to to main.jsx and and above the app we write <Toaster/> and then we go to App.jsx and we after the Routes top  outside of it  in the div we create a button and onclick we run a function inside that we call *toast('congrats')* this has pop up when we click to the button and if we want some icon  we can use *toast.success('completed')* this will give us with "✅ completed" text this type of .

// then we go to *https://v3.tailwindcss.com/* website then *docs* then *guides* then *vite* and we follow what he says 

// after that in the *vs extension* we download *tailwind css intellisense* to get a tailwind suggestion when we write className to our tags

// WARNING: when we write something big we use a massive amount of className by using tailwind to minimize that we use the daisyui tailwind css component library to simplify everything instead of writing a bunch of different classNames for a button we can write a simple classname "btn" to the button and we can get a better and best version of it so that we setup that now 

// we go to *daisy ui library website* since we use forest theme we select a theme called forest then we click *how to use* then 

in the terminal *npm i -D daisyui@v4* in the terminal and in *tailwind.config.js* and then we do inside plugin we *require(daisyui')*  then we start using the simple texts to get start to see how it works 

then in daisyui *theme* ui there are a bunch of theme we choose light dart and forest then to use them we add *daisyui: {theme: ["light","dark","forest"]}*

and to see the result of this in the *div* we give and attribute called *data-theme="forest"* and it works ;

then we go to *HomePage.jsx* and we write a useState of *true* for rateLimiting purpose and and in the div we check if it is *rateLimited* we render the *RateLimitUi.jsx* and in the div beggining we rendered the div element 


