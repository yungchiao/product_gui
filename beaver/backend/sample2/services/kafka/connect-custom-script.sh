#!/bin/bash

echo "This is the custom shell script to be ran mounted in a volume."

# This is an example
echo "Installing Connector"
confluent-hub install --no-prompt confluentinc/kafka-connect-jdbc:10.6.0