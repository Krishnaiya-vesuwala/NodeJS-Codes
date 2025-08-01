const events = require('events');
const eventHandler = new events.EventEmitter();

// eventHandler.on("event1",event1);

// function event1(){
//     console.log("Event 1 is called");
// }

// eventHandler.emit("event1");

eventHandler.once('newListener', (event, listener) => {
    if (event == 'event') {

        console.log("newListener is called");
        eventHandler.on('event', () => {
            console.log('B');
        })
    }

});

eventHandler.on('event', () => {
    console.log('A');
})

eventHandler.emit('event');