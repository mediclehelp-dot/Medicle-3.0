#!/bin/bash

# Setup Script
echo "Starting setup..."

# Check if required dependencies are installed (Example: git)
if ! command -v git &> /dev/null
then
    echo "Error: git is not installed. Please install git to continue."
    exit 1
fi

# Clone the main repository
REPO_URL="https://github.com/user/project.git"
REPO_DIR="./project"

if [ -d "$REPO_DIR/.git" ]; then
    echo "Repository already cloned. Skipping clone step."
else
    echo "Cloning repository from $REPO_URL into $REPO_DIR..."
    git clone "$REPO_URL" "$REPO_DIR"
    if [ $? -ne 0 ]; then
        echo "Error: Failed to clone the repository. Aborting setup."
        exit 1
    fi
fi

# Initialize a virtual environment and activate it
echo "Creating and activating virtual environment..."
python3 -m venv venv
source venv/bin/activate

# Install dependencies
pip install -r $REPO_DIR/requirements.txt

if [ $? -ne 0 ]; then
    echo "Error: Failed to install Python dependencies. Check requirements.txt."
    deactivate
    exit 1
fi

echo "Setup complete! You are now in the virtual environment and dependencies are installed."
echo "To run the application, execute: source venv/bin/activate && python main.py"