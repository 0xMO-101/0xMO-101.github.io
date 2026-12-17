---
title: "Log Fundamentals"
summary: "Why logs matter across security monitoring, investigations and troubleshooting, the main log types, and how to read Windows Event Logs and web server access logs."
date: 2026-11-20T22:27:12.558Z
platform: "TryHackMe"
difficulty: "Easy"
category: "SOC Operations"
os: "Linux"
tags: ["Logs", "Windows Event Logs", "Web Server Logs", "Detection"]
status: "solved"
draft: false
chain: []
---

### Use Cases of Logs

The following are some key areas in which the logs play an integral role.

|Use Case|Description|
|---|---|
|Security Events Monitoring|Logs help us detect anomalous behavior when real-time monitoring is used.|
|Incident Investigation and Forensics|Logs are the traces of every kind of activity. It offers detailed information on what happened during the incident. The security team utilizes the logs to perform root cause analysis of incidents.|
|Troubleshooting|As the logs also record the errors in systems or applications, they can be used to diagnose issues and helpful in fixing them.|
|Performance Monitoring|Logs can also provide valuable insights into the performance of applications.|
|Auditing and Compliance|Logs play a major role in Auditing and Compliance, making it easier with its capability to establish a trail of different kinds of activities.|

*Answer the questions below*
Where can we find the majority of attack traces in a digital system?
-> `logs`

## Types of Logs

|Log Type|Usage|Example|
|---|---|---|
|System Logs|The system logs can be helpful in troubleshooting running issues in the OS. These logs provide information on various operating system activities.|- System Startup and shutdown events  <br>- Driver Loading events  <br>- System Error events  <br>- Hardware events|
|Security Logs|The security logs help detect and investigate incidents. These logs provide information on the security-related activities in the system.|-Authentication events  <br>- Authorization events  <br>- Security Policy changes events  <br>- User Account changes events - Abnormal Activity events|
|Application Logs|The application logs contain specific events related to the application. Any interactive or non-interactive activity happening inside the application will be logged here.|- User Interaction events  <br>- Application Changes events  <br>- Application Update events  <br>- Application Error events|
|Audit Logs|The Audit logs provide detailed information on the system changes and user events. These logs are helpful for compliance requirements and can play a vital role in security monitoring as well.|- Data Access events  <br>- System Change events  <br>- User Activity events  <br>- Policy Enforcement events|
|Network Logs|Network logs provide information on the network’s outgoing and incoming traffic. They play crucial roles in troubleshooting network issues and can also be handy during incident investigations.|- Incoming Network Traffic events  <br>- Outgoing Network Traffic events  <br>- Network Connection Logs - Network Firewall Logs|
|Access Logs|The Access logs provide detailed information about the access to different resources. These resources can be of different types, providing us with information on their access.|- Webserver Access Logs  <br>- Database Access Logs - Application Access Logs  <br>- API Access Logs|

*Answer the questions below*

Which type of logs contain information regarding the incoming and outgoing traffic in the network?
-> `Network Logs`

Which type of logs contain the authentication and authorization events?
-> `Security Logs`

## Windows Event Logs Analysis 
Like other operating systems, Windows OS also logs many of the activities that take place. These are stored in segregated log files, each with a specific log category. Some of the crucial types of logs stored in a Windows Operating System are:

- **Application:** There are many applications running on the operating system. Any information related to those applications is logged into this file. This information includes errors, warnings, compatibility issues, etc.
- **System:** The operating system itself has different running operations. Any information related to these operations is logged in the System log file. This information includes driver issues, hardware issues, system startup and shutdown information, services information, etc.
- **Security:** This is the most important log file in Windows OS in terms of security. It logs all security-related activities, including user authentication, changes in user accounts, security policy changes, etc.

Besides these, several other log files in the Windows operating system are designed for logging activities related to specific actions and applications.

Unlike other log files studied in the previous tasks, which had no built-in application to view them, Windows OS has a utility known as Event Viewer, which gives a nice graphical user interface to view and search for anything in these logs.

To open Event Viewer, click on the Start button of Windows and type ‘Event Viewer’. It will open the Event Viewer for you, as shown below. The highlighted area in the screenshot below shows the different available logs.

<figure class="md-figure"><img src="./media/pasted-image-20261120234633.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261120234704.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

You can click ‘Windows Logs’ from the highlighted section to see the different types of logs we discussed at the beginning of this task.   
The first highlighted portion shows the different log files. When we click one of these log files, we will see the different logs, as can be seen in the second highlighted portion. Lastly, in the third highlighted portion, we have different options for analyzing the logs.

<figure class="md-figure"><img src="./media/pasted-image-20261120234804.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

Let’s double-click on one of these logs to see its contents.

This is how a Windows event log looks. It has different fields. The major fields are discussed below:

<figure class="md-figure"><img src="./media/pasted-image-20261120234901.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

- **Description:** This field has a detailed information of the activity.
- **Log Name:** The Log Name indicates the log file name.
- **Logged:** This field indicates the time of the activity.
- **Event ID:** Event IDs are unique identifiers for a specific activity.

Numerous event IDs are available in Windows event logs. We can use these event IDs to search for any specific activity. For example, event ID 4624 uniquely identifies the activity of a successful login, so you only need to search for this event ID 4624 when investigating successful logins.

Here is a table of some important Event IDs in Windows Operating System.

| Event ID | Description                                        |
| -------- | -------------------------------------------------- |
| 4624     | A user account successfully logged in              |
| 4625     | A user account failed to login                     |
| 4634     | A user account successfully logged off             |
| 4720     | A user account was created                         |
| 4724     | An attempt was made to reset an account’s password |
| 4722     | A user account was enabled                         |
| 4725     | A user account was disabled                        |
| 4726     | A user account was deleted                         |
Event Viewer allows us to search for the logs related to a specific event ID with its ‘Filter Current Log’ feature. We can click on this feature to apply any filter.

<figure class="md-figure"><img src="./media/pasted-image-20261120235104.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

When we click on the ‘Filter Current Log’ option, we will be prompted to enter the event IDs we want to filter. In the screenshot below, I filtered the event ID 4624.

<figure class="md-figure"><img src="./media/pasted-image-20261120235136.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

Once I hit the 'OK' button, I can see all the logs with the event ID: 4624. I can now view any of these logs by double-clicking them.

<figure class="md-figure"><img src="./media/pasted-image-20261120235248.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

Exercise

On Friday, a critical organization reported being a victim of a cyber attack. Upon investigation, critical data was exfiltrated from a file server in the organization’s network. The security team was successful in determining the user name and IP address of the compromised system in the network, which had access to the file server at the time of the attack.

You are tasked to find out the activities of the attacker in this compromised system before he took access to the file server.

*Answer the questions below*

What is the name of the last user account created on this system?

<figure class="md-figure"><img src="./media/pasted-image-20261120235746.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-video"><video controls preload="metadata" playsinline><source src="./media/20261120-2159-36-1511339.mp4" type="video/mp4" /><a href="./media/20261120-2159-36-1511339.mp4">Download the video</a></video></figure>

-> `hacked`

Which user account created the above account?

<figure class="md-figure"><img src="./media/pasted-image-20261121000449.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> `Administrator`

On what date was this user account enabled? Format: M/D/YYYY

<figure class="md-figure"><img src="./media/pasted-image-20261121000549.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261121000640.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> `6/7/2024`

Did this account undergo a password reset as well? Format: Yes/No

<figure class="md-figure"><img src="./media/pasted-image-20261121000836.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261121000816.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> `Yes`

## Web Server Logs Analysis

We interact with many websites daily. Sometimes, we just want to view the website, and sometimes, we want to log in or upload a file into any available input field. These are just different kinds of requests we make to a website. All these requests are logged by the website and stored in a log file on the web server running that website.

This log file contains all the requests made to the website along with the information on the timeframe, the IP requested, the request type, and the URL. Following are the fields taken from a sample log from an Apache web server access log file which can be found in the directory: /var/log/apache2/access.log  

- **IP Address:** “172.16.0.1” - The IP address of the user who made the request.
    
- **Timestamp:** “[06/Jun/2024:13:58:44]” - The time when the request was made to the website.
    
- **Request:** The request details.
    
    - **HTTP Method:** “GET” - Tells the website what action to be performed on the request.
    - **URL:** “/” - The requested resource.
- **Status Code:** “200” - The response from the server. Different numbers indicate different response results.
    
- **User-Agent:** “Mozilla/5.0 (Macintosh; Intel Mac OS X 10_12_3) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/58.0.3029.110 Safari/537.36” - Information about the user’s Operating System, browser, etc. when making the request.
    

We can perform manual log analysis by using some command line utilities in the Linux operating system. The following are some commands that can be useful during manual log analysis. 

`cat` is a popular utility for displaying the contents of a text file. We can use the cat command to display the contents of a log file, as they are typically in the text format.

<figure class="md-figure"><img src="./media/pasted-image-20261121001557.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

Most systems rotate the logs regularly. This rotation helps them create individual log files for specific timeframes and not carry them all in a single log file. But sometimes, we may need to combine two log files. The cat command-line utility can also be helpful in this case. We can combine the results of multiple files within one single file, as shown below.

<figure class="md-figure"><img src="./media/pasted-image-20261121001623.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

`grep` is a very useful command line utility that allows you to search for strings and patterns inside a log file. For example, you may need to search if a specific IP address is present in your log file. You can do this by using the following command: The following command will search the access.log file for the string ‘192.168.1.1’ and display all the lines with this string.

<figure class="md-figure"><img src="./media/pasted-image-20261121001640.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

The `less` command is helpful for handling multiple log files. You may need to analyze specific chunks one by one. For this, you can use the less command-line utility, which helps you view one page at a time.

<figure class="md-figure"><img src="./media/pasted-image-20261121001658.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

Use `spacebar` to move to the next page and `b` to the previous page.

After running this command, the logs would be displayed in pages, one after one, making it easy for manual analysis. If you wish to search for something in the logs, you can type `/` followed by the pattern you are searching for and hit enter. 

Use `n` to navigate to the next occurrence of your search and `N` to navigate to the previous occurrence of your search.

*Answer the questions below*

What is the IP which made the last GET request to URL: “/contact”?

<figure class="md-figure"><img src="./media/pasted-image-20261121002513.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> `10.0.0.1`

When was the last POST request made by IP: “172.16.0.1”?

<figure class="md-figure"><img src="./media/pasted-image-20261121002641.png" alt="Log Fundamentals — screenshot" loading="lazy" decoding="async" /></figure>

-> `06/Jun/2024:13:55:44`

Based on the answer from question number 2, to which URL was the POST request made?

-> `/contact`
