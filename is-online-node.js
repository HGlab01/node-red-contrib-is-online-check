module.exports = function(RED) {
    function IsOnlineNode(config) {
        RED.nodes.createNode(this, config);
        const node = this;

        // The input event is triggered whenever a message reaches the node
        node.on('input', async function(msg) {
            // Set visual status in Node-RED editor to "checking"
            node.status({fill:"blue", shape:"dot", text:"checking..."});

            try {
                // Dynamically import the ESM module (is-online v10+)
                const { default: isOnline } = await import('is-online');
                
                // Execute the check
                const status = await isOnline();

                if (status) {
                    // Update UI status to green
                    node.status({fill:"green", shape:"dot", text:"online"});
                    // Pass the message to the next node
                    node.send(msg);
                } else {
                    // Update UI status to red
                    node.status({fill:"red", shape:"circle", text:"offline"});
                    // Stop the flow by sending null
                    node.send(null);
                }
            } catch (error) {
                // Update UI status to error and log it
                node.status({fill:"red", shape:"ring", text:"error"});
                node.error("Connectivity check failed: " + error.message, msg);
            }
        });
    }
    // Register the node type with Node-RED
    RED.nodes.registerType("is-online-check", IsOnlineNode);
}