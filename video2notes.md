# Video 2. Igniting our App

set up github ssh 

What is npm:

You think it will node package manager but npm does not mean that.

it mean everything but not node package manager

npm =⇒ it acts like a node package manager. biggest package manager. all the packages are hosted here. all libraries you need hosted from npm.

how to make our app use npm:

package.json is a configration for our npm 

why we need this file:

our project is dependent on lot of packages. npm manages it. what is the version of the package it is managed by npm and npm manages it in package.json file.

 install our dependencies:

most imp package is bundler:

what is bundler :

our whole  project needs to be clean, managed. web pack or parcel or wheat these are bundlers

bundlers =⇒ bundles our app to push it to production 

in our project we will use parcel 

All bundlers do same things but their algorithms will be different or their way of doing is different

Parcel is One of the best libraires. Suppose our app is skeleton parcel will give it to muscle our app or strength to our app 

We will install parcel :

any depedency to install use same command:

npm install (then dependency name like ) -D parcel 

 There are two type of dependencies:

1. Dev =⇒ generally required for development phase
2. Normal dependency =⇒ used in production also

More search on internet.

### Caret and tilde used in package.json (learn yourself)imp interview question

💡 **Super shortcut to remember:**

- `^` = same major version → features + fixes allowed
- `~` = same minor version → fixes only

### 1️⃣ Caret `^` → “Same big house, different rooms allowed”

- `"react": "^18.2.0"`
- Can update **minor and patch** inside major 18:
    - `18.2.1`, `18.5.0`, `18.9.3` ✅
- Cannot jump to 19.x → would be a **big change** ❌

---

### 2️⃣ Tilde `~` → “Same room, small repairs only”

- `"parcel": "~2.8.3"`
- Can update **patch only**:
    - `2.8.4`, `2.8.9` ✅
- Cannot go to `2.9.0` → new features ❌

        When we put ^ in our parcel version 

- `^ ==> When their is minor update in our version parcel will automatically upgrade it`

        When we put ~ in our parcel version

- `~ ==> It will automatically update major version`

### Difference between package.json & package lock.json (imp interview Q)

package.json:

When their is update it upgrades the version and it has caret and tilde

package lock.json:

keep the track of exact version(locks the version and keeps the record of it)

Why useful:

### What is node modules folder created when installed parcel:

contains all the code that we fetched from npm. fetching all the code and putting in node modules

database where all our packges are available or exist.

Why we have lot of files while we install only parcel:

Because parcel as a project has its own dependencies and those dependencies has thier own depedencies.

### This is called transitive dependencies

Parcel is a beast but it needs help of other packages. So parcel installs other depedences or libraries. Parcel needs all of them. ITs all is important.

### how much files are package.json files in our project:

Every depedency has its own package.json file.

### git ignore file:

In this file we include the name of file which we dont want to put  on  git hub

We dont need to push node modules file on github because:

If you have package and package lock.json we will download node modules or we can recreate our node modules.

but we will have to push package and lock package json files on github

### Whatever we regenerate dont put it to git. Push only essential things on git

# Part 2:

### npx:

When we write npm we are only installing a package but when we want to execute the package we will use npx It will execute that package.

command =⇒ npx parcel (file name)index.html

after writing this command parcel make our local host server which is more better 

### Cdn links are not preferred to use react or bring react in project:

we dont make to another network to call react. Suppose when our react version is updated we have to update our url links always 

So we have to install react:(We are not using -D in this command because we have to download react normlly)

command: npm install react 

or npm i react (i is short form of install we can use i instead of writing install)

command : npm i react-dom

Now we no longer to use cdn links and removes from our code:

### When we remove cdn links and again make our local server we will saw an error in console:

ReferenceError: React is not defined

why: we have just installed our package. it does not understand where the keyword React is coming from. How do we use this :

We will use keyword import 

```jsx
 import React from "react";
 import ReactDOM from "react-dom";
```

When we add these lines An error will be shown :

Error=⇒@parcel/transformer-js: Browser scripts cannot have imports or exports.

Parcel makes our error good looking.

What it means:

In index.html we are adding app.js as a normal javascript. It treats it as a normal javascript and normal javascript has not import and export that’s why this error is showing

Solution:

We need to tell the browser that this file is not normal file by writing 

type module.

```html
<body>
    <div id="root"></div>

    
<script type="module" src="app.js"></script>
  </body>
```

Right now Weu wrote:

```
import ReactDOM from "react-dom";
```

That is the **old API**. And it shows error 

×
TypeError: (0 , _reactDomDefault.default).createRoot is not a function

To solve this problem we have to write this line in following type:

```
import ReactDOM from "react-dom/client";
```

Now new error came  Each child in a list should have a unique "key" prop.

To solve this error we have to give a key 

```jsx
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
        React.createElement("h2", { id: "myh2", key: "h4" }, "This is my h2 tag")
      ]
    )
  ]
);
```

Now this is executing with out any errors

People thinks react apps fast because react is fast .. but react is not only thing that is makig our app fast there are so many other things that make our app fast like bundler like parcel

Parcel also can not do everything. It also uses other libraries or packages to do tasks but it manges everything. React uses lot of other libraries to make our app faster

### Search about what is consistent hashing:

## One-Line Understanding

**Consistent hashing idea:**

> Give every item a **stable unique identity** so the system can update only what changed.
> 

React uses this concept with **keys during reconciliation**.

### [Parceljs.org](https://parceljs.org/) (read the documentation of parcel)

Remove main from the json other wise it will throw an error

command=⇒ npx parcel build index.html

it will bundle. put all those fill in new folder name dist. dist contains development build

When we write this command it generates development  build of your project . When it generates dev build it stores in dist 

### Parcel cache and dist files will be regenerated (we don’t need to push it on github)

### Make our app compitable for older browsers:

We will use browser list 

```json
"browserslist":[
    "last 2 version"
  ]
```

We have to add it in package.json .

### visit website (broswerlist.dev) it shows how much browser are used according to given command like we write last 2 versions it will take all the last two versions of all broswer (We will also make it for one browser like chrome )visit web and explore more

This is how we can make our app for older browsers

### We have created our create react app and learned a lot