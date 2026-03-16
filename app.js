//  import React from "react";
// import ReactDOM from "react-dom";

//    Part 1
// const heading = React.createElement(
//   "h1",
//   { id: "heading", xyz: "abc" },
//   "Hello world from react",
// );
// console.log(heading) //Object
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading);

//  Part  2. Nested structure

/*       Like this one
       
    <div id="parent">
        <div id="child">
            <h1>I am h1 tag</h1>
        </div>
     </div>

        We learn to create a single element but how to create nested
        elements like given upper 
    
            Lets learn how to do this.
        reactElement(object)==> Html (browser understands)
    */

// const parent = React.createElement("div", { id: "parent" },
//     React.createElement("div", { id: "child" },
//     React.createElement("h1", { id: "myh1" }, "This is my h1 tag")
//     )

// );
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

/*
            When we have more than 1 child and create siblings how 
            to do this 
            Example we have to add h2 tag also 

            <div id="parent">
        <div id="child">
            <h1>I am h1 tag</h1>
            <h2>I am h2 tag</h2>

        </div>
        </div>

          Lets learn how to do this:


            */
// const parent = React.createElement("div", { id: "parent" },
//     React.createElement("div", { id: "child" },
//     [React.createElement("h1", { id: "myh1" }, "This is my h1 tag"),
//     React.createElement("h2", { id: "myh2" }, "This is my h2 tag")]
//     )

// );
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(parent);

/*
             1 catch
            If we have to create this type of structure: 

            <div id="parent">
        <div id="child">
            <h1>I am h1 tag</h1>
            <h2>I am h2 tag</h2>

        </div>
        <div id="child">
            <h1>I am h1 tag</h1>
            <h2>I am h2 tag</h2>

        </div>

        </div>
                   Lets try this 
                
            */
import React from "react";
import ReactDOM from "react-dom/client";


const parent = React.createElement(
  "div",
  { id: "parent" },
  [
    React.createElement(
      "div",
      { id: "child", key: "child1" },
      [
        React.createElement("h1", { id: "myh1", key: "h1" }, "This is my h1 tag"),
        React.createElement("h2", { id: "myh2", key: "h2" }, "This is my h2 tag")
      ]
    ),

    React.createElement(
      "div",
      { id: "child2", key: "child2" },
      [
        React.createElement("h1", { id: "myh1", key: "h3" }, "This is my h1 tag"),
        React.createElement("h2", { id: "myh2", key: "h4" }, "This is my h2  tag")
      ]
    )
  ]
);


// const parent = React.createElement("div", { id: "parent" },
//     [React.createElement("div", { id: "child" },
//     [React.createElement("h1", { id: "myh1",key:"h1" }, "This is my h1 tag"),
//     React.createElement("h2", { id: "myh2",key:"h2" }, "This is my h2 tag")]
//     ),[React.createElement("div", { id: "child2" },
//     [React.createElement("h1", { id: "myh1",key:"h3" }, "This is my h1 tag"),
//     React.createElement("h2", { id: "myh2",key:"h4" }, "This is my h2 tag")]
//     )]]

// );
const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent);
