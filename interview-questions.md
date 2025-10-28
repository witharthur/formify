1\. How to validate form inputs in JavaScript?
----------------------------------------------

Access input values, check conditions, and test against rules:

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   const value = input.value.trim();  if (value === '' || value.length < 2) {      return false;  }  return true;   `

2\. What is event.preventDefault()?
-----------------------------------

Stops the browser's default action. For forms, it prevents page reload on submit.

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   form.addEventListener('submit', (e) => {      e.preventDefault();  });   `

3\. How to check email format with regex?
-----------------------------------------

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;  if (emailRegex.test(email)) {      // Valid  }   `

4\. Difference between client-side and server-side validation?
--------------------------------------------------------------

**Client-side:**

*   Runs in browser
    
*   Instant feedback
    
*   Can be bypassed
    
*   For UX
    

**Server-side:**

*   Runs on server
    
*   Secure, can't bypass
    
*   Required for security
    
*   Final validation
    

**Use both together!**

5\. How to show error messages dynamically?
-------------------------------------------

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   errorElement.textContent = 'Error message';  errorElement.classList.add('show');  inputElement.classList.add('error');   `

6\. What is form submission?
----------------------------

Sending form data to a server. Can be traditional (page reload) or AJAX (no reload).

7\. How to improve form accessibility?
--------------------------------------

*   Use tags with for attribute
    
*   Add aria-describedby for errors
    
*   Ensure keyboard navigation works
    
*   Use sufficient color contrast
    
*   Provide clear error messages
    

8\. How to handle form reset?
-----------------------------

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   form.reset();   `

Or manually clear each field:

javascript

Plain textANTLR4BashCC#CSSCoffeeScriptCMakeDartDjangoDockerEJSErlangGitGoGraphQLGroovyHTMLJavaJavaScriptJSONJSXKotlinLaTeXLessLuaMakefileMarkdownMATLABMarkupObjective-CPerlPHPPowerShell.propertiesProtocol BuffersPythonRRubySass (Sass)Sass (Scss)SchemeSQLShellSwiftSVGTSXTypeScriptWebAssemblyYAMLXML`   input.value = '';   `

9\. What are common security issues with forms?
-----------------------------------------------

*   **XSS** - Script injection
    
*   **SQL Injection** - Database attacks
    
*   **CSRF** - Unauthorized requests
    
*   **File Upload Attacks**
    

**Prevention:** Server-side validation, input sanitization, HTTPS, CSRF tokens

10\. How does HTML5 built-in validation differ from JS validation?
------------------------------------------------------------------

**HTML5:**

*   Attributes: required, type="email", pattern
    
*   Automatic, no code needed
    
*   Limited customization
    

**JavaScript:**

*   Full control
    
*   Custom error messages
    
*   Complex logic