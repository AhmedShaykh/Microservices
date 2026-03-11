const amqp = require("amqplib");

const RABBITMQ_URL = process.env.RABBIT_URL;

let connection;

let channel;

async function connect() {

    try {

        connection = await amqp.connect(RABBITMQ_URL);

        channel = await connection.createChannel();

        console.log("✅ Connected To RabbitMQ");

    } catch (error) {

        console.error("RabbitMQ connection error:", error);

    }

};

async function subscribeToQueue(queueName, callback) {

    if (!channel) {

        console.log("Channel not ready. Connecting...");

        await connect();

    }

    if (!channel) {

        console.log("RabbitMQ channel still not available");

        return;

    }

    await channel.assertQueue(queueName);

    channel.consume(queueName, (message) => {

        if (!message) return;

        callback(message.content.toString());

        channel.ack(message);

    });

};

async function publishToQueue(queueName, data) {

    if (!channel) await connect();

    if (!channel) return;

    await channel.assertQueue(queueName);

    channel.sendToQueue(queueName, Buffer.from(data));

};

module.exports = {
    connect,
    subscribeToQueue,
    publishToQueue
};