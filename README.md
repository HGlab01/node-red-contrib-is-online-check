# node-red-contrib-is-online-check

A simple Node-RED node that checks for internet connectivity using the `is-online` npm package.

## Functionality

This node intercepts the message flow to verify if an active internet connection exists. 

- **If Online:** The original `msg` object is passed through to the output.
- **If Offline:** The node sends `null`, effectively stopping the flow at this point.

The node also provides a visual status indicator in the Node-RED editor:
- 🔵 **blue**: Checking connectivity...
- 🟢 **green**: Online (Message passed)
- 🔴 **red**: Offline (Message dropped)
