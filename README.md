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
 
Theoretically if in this case I used localStorage to not only store the username but also the user id and password, the attacker could exfiltrate the data through a file explorer if they had physical or remote access to my computer. They could also inject XSS code to potentially make changes to the data or read it easily. 
<br></br>
 
The best way to mitigate this security issue is to never store passwords in the browser at all. Instead, once the server verifies a login, it should keep the session in a cookie with the HttpOnly, Secure and SameSite attributes set. HttpOnly stops client-side JavaScript from reading the cookie, which is what protects against the XSS scenario above. It doesn't stop everything on its own though, since cookies sent automatically by the browser are still exposed to cross-site request forgery (CSRF), which is basically tricking an authenticated user into submitting an unintended request to a trusted site, so that still needs its own mitigation such as SameSite or CSRF tokens. I included a link to the [documentation](https://community.owasp.org/HttpOnly) for anyone who is interested how HttpOnly works and how to implement it.
<br></br>
 
### Security Issue #2: Unsanitised Code
The second security issue that the website contains is unsanitised coding practices that could be a risk to HTML injections for example. There is a chunk of code which basically asks for an input for the name of the user, now the only sanitisation of this code is a check on the input length. This means that an attacker could theoretically post a phishing link but it will only apply to their localStorage. Regardless of local or not, this is an example of why there should be code sanitisation. 
<br></br>
 
<img width="1913" height="923" alt="image" src="https://github.com/user-attachments/assets/d9c702fc-ec51-4d0f-b23e-c6ed708ce2ec" />
<br></br>
 
<img width="1037" height="414" alt="image" src="https://github.com/user-attachments/assets/5c033900-e62b-4826-86e5-af462ecaeceb" />
<br></br>
 
The injected code example shows how unsanitised the website code is by using this injection example in the input username field. The injection code a link to example.com with a message saying Click Me and is used only for testing purposes.
<br></br>
 
`<a href="https://example.com/">Click Me</a>`
<br></br>
 
<img width="1903" height="907" alt="image" src="https://github.com/user-attachments/assets/5bc2eecb-e493-4b04-801b-f6f629459693" />
<br></br>
 
This injection example showcase shows that the website code is vulnerable to HTML injections.
<br></br>
 
 
Another example is that if the attacker knows the path of a HTML page, they could easily go to that exact page. For context, I the assignment that I did for this website requires a login page for the learning goals page and the way that I manage to do this is to create another HTML page that was just for the login. So if a user clicks on the learning goals tab, they would go to the login HTML page instead have to input the correct password to login.
<br></br>
 
<img width="777" height="169" alt="image" src="https://github.com/user-attachments/assets/957cdec5-bb7f-4689-82f2-b4e4f4e6ae7a" />
<br></br>
 
 
This HTML code shows how does the redirection of the learning goals page works and spoiler warning, it is not that impressive as it only directs it to the HTML login page.
<br></br>
 
<img width="1980" height="593" alt="image" src="https://github.com/user-attachments/assets/cc5fdb91-0bb6-4f7c-b5b8-ff7acdcf4306" />
<br></br>
 
If the attacker knew the path they could just go to the learning goals page via actually searching for it in the search bar like this example.
<br></br>
 
<img width="1915" height="531" alt="image" src="https://github.com/user-attachments/assets/7eff5aea-d4a1-4335-820e-26635ee25df6" />
<br></br>
 
<img width="1915" height="665" alt="image" src="https://github.com/user-attachments/assets/c64ac538-f632-4f20-8fa9-945f1671e0e8" />
<br></br>
 
 
The impact of this vulnerabilities is that the website's content could be changed to offensive or misleading messages, imagery or announcements. The attacker could inject code that could lead to phishing attempts, credential theft or escalation to XSS. The impact of the login HTML issue is that an attacker could access resources easily without needing the password, simply by knowing or guessing the page's path.
<br></br>
 
The way to mitigate these vulnerabilities is to simply add code sanitisation so that HTML injections could not be injected into the website by having checks in place. A way to mitigate the unauthorised access is to make sure that every request to a protected page is checked on the server side, and deny any resources that are not meant for the public by default. Test the previous two mitigation strategies via using a non-admin account and attempting to do the previous vulnerabilities above.
<br></br>
 
### Security Issue #3: Exposed Code
The final security issue that I found and would like to discuss on is exposed code, exposed code in terms of security is when there is hard coded values such as login credentials or APIs that are out in the open and everyone can see them via inspecting the website code. In the website's JavaScript code, there is a simple check to check if the password is correct for the login page as shown here via inspect and I am sure many other people who are performing a web penetration test or a web security analysis would find this humorous as I did.
<br></br>
 
<img width="1703" height="764" alt="image" src="https://github.com/user-attachments/assets/34fdcfc3-94f3-4d68-9fea-1c4f5f862c58" />
<br></br>
 
The impact of this sort of security issue is that the attacker would get a laugh out of this and also they would be able to login very easily to the login page. While this has nothing really special in this website, if for example a banking website had this sort of issue for the admin account, the bank website would get hacked and the attacker could escalate their privileges by adding in a separate account that allows the attacker for persistence and potentially steal data or finances. 
<br></br>
 
The best way to mitigate this type of vulnerability is to outright remove the code and keep any credential related stuff on the back end securely. The implementation of HttpOnly helps with keeping the session secure once logged in too, since it works only on the browser, meaning that it blocks client-side JavaScript while the server can receive the cookie, though it does nothing to fix a hardcoded password like this one, that needs removing entirely and verifying on the server instead.
<br></br>
 
## Conclusion
To conclude, the website has vulnerabilities within the HTML and JavaScript code that are present due to a lack of sanitisation that deals with these security issues and also the exposed code. These issues could be easily fixed by removing certain functions within the website and replacing them with up to date practices that are recommended by most people. The impact of a website made similar to this range from credentials being stolen, unauthorised access and finally unauthorised admin changes being made to the website. Like I mentioned before this was just a fun project to test my knowledge of what I learnt from learning the front end and back end of web technologies from a security perspective. This is a website that I own and please do not perform this sort of analysis unless your the owner or with permission of the owner of the website.

