# web_assignment_security-analysis

## Introduction?
This is a security analysis on an assignment that was basically creating a website that analyses the potential security vulnerabilities that exist in the website's HTML and JavaScript code. This is also goes to the impact the vulnerabilities have to the user and business. Finally this will go through the mitigation to patch the vulnerabilities so that the person who is reading this can also learn how to patch these vulnerabilities.

## Legal Disclaimer
This is a website that I made during university and so the tools and methods I used on this website that I own are completely legal to use in my case. Please do not replicate any of these unless you are the owner of the website or have permission from the website owner.

## WHY?
The reason why I am performing a security analysis on a first year's university student's website assignment is that I was currently learning how to web technologies, both front-end and back-end work in a security perspective and I want to apply some of the things I have learnt through a project. I often look back on how poorly how it look and remember how I was trying to do my best to put in the requirements that it the assignment asked for a got a decent grade on it. I knew the website's code was insecure but I always wonder if there was more flaws in it than meets the eye.

## Security Issues

### Security Issue #1: localStorage
The first security issue that is in the website code is the use of localStorage it is used to store only for the username of the website with the key named username and the value being the actual username. While in this case, it is not catastrophic since the data in the localStorage is just username. It can get severe quickly if the introduction of user id or passwords are present since they are not encrypted and also vulnerable to cross site scripting (XSS) attacks.
<img width="817" height="319" alt="image" src="https://github.com/user-attachments/assets/f53d2e0c-91c6-473c-9f5d-46e86907fc54" />

<br></br>
Theoretically if in this case I used localStorage to not only store the username but also the user id and password, the attacker could exfilerate the data through a file explorer if they had physical or remote access to my computer. They could also inject XSS code to potentially make changes to the data or read it easily. 
<br></br>

<br></br>
The best way to mitigate this security issue is to use HttpOnly cookies only for sensitive data such as user id, passwords or anything else that an attacker could use. HttpOnly does has some trade offs such as cross-site forgery requests which is basically tricking an authenitcated user into submitting an unintended request to a trusted site however this is a well known issue, that has well known mitigation straigies. I included a link to the [documentation](https://community.owasp.org/HttpOnly) for anyone who is interested how HttpOnly works and how to implement it.
<br></br>

### Security Issue #2: Unsatinised Code
- html injection
- if user knows the path to website, they can input the path to bypass the security check

- could allow for malware to be distributed easily
- could allow for the attacker to access resouces that they are not authorised to see.

- 


### Security Issue #3: Exposed Code
- clearly showing the creditionals for the login page in the JavaScript code

- allows the attacker to login easily

- remove pieces of the code and keep any creditional related stuff on the backend



