console.log("Content script loaded");

const findComposeToolbar = () => {
    const selectors = ['.aDh', '.btC', '[role="toolbar"]', '.gU.Up'];

    for(const selector of selectors) {
        const toolbar = document.querySelector(selector);
        if(toolbar) {
            return toolbar;
        }
    }
    return null;
};

const getEmailContent = () => {
    const selectors = ['.a3s.aiL', '.h7', '[role="presentation"]', '.gmail_quote'];

    for(const selector of selectors) {
        const emailContent = document.querySelector(selector);
        if(emailContent) {
            return emailContent.innerText.trim();
        }
    }
    return '';
}
const createAIButton = () => {
    const button = document.createElement('button');
    button.className = 'ai-reply-button';
    button.innerHTML = 'AI Reply';
    button.setAttribute('role', 'button');
    button.setAttribute('data-tooltip', 'Generate AI reply');
    return button;
};

const injectButton = () => {
    const buttonContainerExists = document.querySelector('.ai-reply-button-container');
    if(buttonContainerExists) {
        buttonContainerExists.remove();
    }

    const toolbar = findComposeToolbar();
    if(!toolbar) {
        console.log("Compose toolbar not found");
        return;
    }

    const sendButton = toolbar.querySelector('[role="button"][data-tooltip*="Send"]');
    if (!sendButton) {
        console.log("Send button not found");
        return;
    }

    console.log("Toolbar found, creating AI button");
    const AIButton = createAIButton();

    const buttonContainer = document.createElement('div');
    buttonContainer.className = 'ai-reply-button-container';
    buttonContainer.appendChild(AIButton);

    AIButton.addEventListener('click', async () => {
        try {
            AIButton.innerHTML = "Generating...";
            AIButton.disabled = true;

            const emailContent = getEmailContent();
            const response = await fetch('https://thawing-journey-18526-cc0a213baf0e.herokuapp.com/api/email/generate', {
                method: 'POST',
                headers: {'Content-Type': 'application/json'},
                body: JSON.stringify({ 
                    emailContent: emailContent,
                    tone: "professional"
                })
            });

            if(!response.ok) {
                throw new Error('Failed to fetch AI response');
            }
            const generatedReply = await response.text();
            const replyBox = document.querySelector('[role="textbox"], [g_editable="true"], .Am.Al.editable.LW-avf.tS-tW');

            if(replyBox) {
                replyBox.focus();
                document.execCommand('insertText', false, generatedReply);
            } else {
                console.log("Reply box not found");
            }

        } catch (error) {
            console.error(error);
            alert("Error generating AI reply.");
        } finally {
            AIButton.innerHTML = "AI Reply";
            AIButton.disabled = false;
        }
    });

    // Insert the container with our button before the Send button's parent container
    const sendButtonContainer = sendButton.parentNode;
    sendButtonContainer.parentNode.insertBefore(buttonContainer, sendButtonContainer);
};

const observer = new MutationObserver((mutations) => {
    for(const mutation of mutations) {
        const addedNodes = Array.from(mutation.addedNodes);
        const hasComposeElements = addedNodes.some(node => 
            node.nodeType === Node.ELEMENT_NODE && 
            (node.matches('.aDh, .btC, [role="dialog"]') || node.querySelector('.aDh, .btC, [role="dialog"]'))
        );

        if(hasComposeElements) {
            console.log("Compose window detected");
            setTimeout(injectButton, 500);
        }
    }
});

observer.observe(document.body, { childList: true, subtree: true });