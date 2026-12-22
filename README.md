# What is Calendarly

**Calendarly** is a calendar web app designed for planning and organising events for small groups. This app is an ideal choice for planning family gatherings, birthday parties or any event where the number of people involved would make messaging groups too complicated to use.

Visit ~~[calendarly.io](https://calendarly.io/)~~ to try it out!

# Installation guide

```sh
# Clone the repository
git clone https://github.com/Barni-Mezei/Calendarly2.git

cd Calendarly2

# Install dependencies
npm install

# Start the server
node server/server.js

# View the page on:
http://localhost:5500/profile
```

## Step 3

- Screen: The user profile page. Here, the user sees it's friends and pending friend requests.
- Address: /api/friendslist
- Data file: `server/database/database.js: line 272`
- One row: `{ "username": "KissJanos42" }`
- Run: See the installation guide section, then visit, http://localhost:5500/profile


# How to use

- Optionally start by registering a user
- Then create an event
- Invite your friends to the event, or send them a public link
- As a participant, after joining to an event, select the dates you would be available for this event
- When everyone is done selecting ranges, the best possible date will be shown
