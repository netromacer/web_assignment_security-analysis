# web_assignment_security-analysis

## Introduction?
This is a security analysis on an assignment that was basically creating a website that analyses the potential security vulnerabilities that exist in the website's HTML and JavaScript code. This is also goes to the impact the vulnerabilities have to the user and business. Finally this will go through the mitigation to patch the vulnerabilities so that the person who is reading this can also learn how to patch these vulnerabilities.
<br></br>

## Legal Disclaimer
This is a website that I made during university and so the tools and methods I used on this website that I own are completely legal to use in my case. Please do not replicate any of these unless you are the owner of the website or have permission from the website owner.
<br></br>

## WHY?
The reason why I am performing a security analysis on a first year's university student's website assignment is that I was currently learning how to web technologies, both front-end and back-end work in a security perspective and I want to apply some of the things I have learnt through a project. I often look back on how poorly how it look and remember how I was trying to do my best to put in the requirements that it the assignment asked for a got a decent grade on it. I knew the website's code was insecure but I always wonder if there was more flaws in it than meets the eye.
<br></br>

## Security Issues

### Security Issue #1: localStorage
The first security issue that is in the website code is the use of localStorage it is used to store only for the username of the website with the key named username and the value being the actual username. While in this case, it is not catastrophic since the data in the localStorage is just username. It can get severe quickly if the introduction of user id or passwords are present since they are not encrypted and also vulnerable to cross site scripting (XSS) attacks.
<img width="817" height="319" alt="image" src="https://github.com/user-attachments/assets/f53d2e0c-91c6-473c-9f5d-46e86907fc54" />
<br></br>

Theoretically if in this case I used localStorage to not only store the username but also the user id and password, the attacker could exfilerate the data through a file explorer if they had physical or remote access to my computer. They could also inject XSS code to potentially make changes to the data or read it easily. 
<br></br>

The best way to mitigate this security issue is to use HttpOnly cookies only for sensitive data such as user id, passwords or anything else that an attacker could use. HttpOnly does has some trade offs such as cross-site forgery requests which is basically tricking an authenitcated user into submitting an unintended request to a trusted site however this is a well known issue, that has well known mitigation straigies. I included a link to the [documentation](https://community.owasp.org/HttpOnly) for anyone who is interested how HttpOnly works and how to implement it.
<br></br>

### Security Issue #2: Unsatinised Code
The second security issue that the website contains is unsatinised coding practices that could be a risk to HTML injections for example. There is a chunk of code which basically asks for an input for the name of the user, now the only satinisation of this code is that it does not take value's length that are less than zero. This means that an attacker could theoretically posts a phishing link but it will only apply to their localStorage. Regardless of local or not, this is an example of why there should be code satinisation. 
<br></br>

<img width="1913" height="923" alt="image" src="https://github.com/user-attachments/assets/d9c702fc-ec51-4d0f-b23e-c6ed708ce2ec" />
<br></br>

<img width="1037" height="414" alt="image" src="https://github.com/user-attachments/assets/5c033900-e62b-4826-86e5-af462ecaeceb" />
<br></br>

The injected code example shows how unsatinised the website code is by using this injection example in the input username field. The injection code a link to example.com with a message saying Click Me and is used only for testing purposes.
<br></br>

`<a href="https://example.com/">Click Me</a>`
<br></br>

<img width="1903" height="907" alt="image" src="https://github.com/user-attachments/assets/5bc2eecb-e493-4b04-801b-f6f629459693" />
<br></br>

This injection example showcase shows that the website code is vulnerable to HTML injections.
<br></br>


Another example is that if the attacker knows the path of a HTML page, they could easily go to that exact page. For context, I the assignment that I did for this website requires a login page for the learning goals page and the way that I manage to do this is to create another HTML page that was just for the login. So if a user clicks on the learning goals tab, they would go to the login HTML page instead have to input the correct password to login.
<br></br>

<img width="1980" height="593" alt="image" src="https://github.com/user-attachments/assets/cc5fdb91-0bb6-4f7c-b5b8-ff7acdcf4306" />
<br></br>

This HTML code shows how does the redirection of the learning goals page works and spoiler warning, it is not that impressive.

<img width="777" height="169" alt="image" src="https://github.com/user-attachments/assets/957cdec5-bb7f-4689-82f2-b4e4f4e6ae7a" />


- if user knows the path to website, they can input the path to bypass the security check

- could allow for malware to be distributed easily
- could allow for the attacker to access resouces that they are not authorised to see.

- 


### Security Issue #3: Exposed Code
- clearly showing the creditionals for the login page in the JavaScript code

- allows the attacker to login easily

- remove pieces of the code and keep any creditional related stuff on the backend



