---
title: "Windows Fundamentals 2"
summary: "Built-in Windows administration tools: System Configuration (MSConfig), advanced system settings and UAC, Computer Management, System Information, Command Prompt, and the Registry Editor."
date: 2026-11-08T12:23:52.880Z
platform: "TryHackMe"
difficulty: "Easy"
category: "Operating Systems"
os: "Windows"
tags: ["Windows", "MSConfig", "Computer Management", "Registry", "System Information"]
status: "solved"
draft: false
chain: []
---

## System Configuration
The **System Configuration** utility (`MSConfig`) is for advanced troubleshooting, and its main purpose is to help diagnose startup issues.

<figure class="md-figure"><img src="./media/msconfig-start.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

**Note**: You need local administrator rights to open this utility.
The utility has five tabs across the top. Below are the names for each tab. We will briefly cover each tab in this task. 

1. General
2. Boot
3. Services
4. Startup
5. Tools

<figure class="md-figure"><img src="./media/msconfig1.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

In the **General** tab, we can select what devices and services for Windows to load upon boot. The options are: **Normal**, **Diagnostic**, or **Selective**. 

In the **Boot** tab, we can define various boot options for the Operating System.

<figure class="md-figure"><img src="./media/msconfig2.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

The **Services** tab lists all services configured for the system regardless of their state (running or stopped). A service is a special type of application that runs in the background.

<figure class="md-figure"><img src="./media/msconfig3.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

In the **Startup** tab, you won't see anything interesting in the attached VM.  Below is a screenshot of the Startup tab for **MSConfig** from my local machine.

<figure class="md-figure"><img src="./media/msconfig4.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

As you can see, Microsoft advises using **Task Manager (**`taskmgr`**)** to manage (enable/disable) startup items. The System Configuration utility is **NOT** a startup management program.

`**Win + R**`, which opens the Run Dialog, typing **`shell:startup`**, and then pressing Enter. This will display all startup programs as shortcuts or executables that are configured to run automatically the next time a user logs in. This is where you can verify applications that are configured to launch at startup

<figure class="md-figure"><img src="./media/6645aa8c024f7893371eb7ac-1764766867993.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

Now coming back to the `msconfig`. There is a list of various utilities (tools) in the Tools tab here that we can run to configure the operating system further. There is a brief description of each tool to provide some insight into what the tool is for.

<figure class="md-figure"><img src="./media/msconfig5.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

To run a tool, we can use the command to launch the tool via the run prompt, command prompt, or by clicking the `Launch` button.

## Advanced System Settings
Windows gives you some additional configuration settings as well, which you can use to control the performance behavior and system recovery. To access this option, you can search for `View advanced system settings` in your search bar and open it. This will open a `System Properties` panel as shown below:

<figure class="md-figure"><img src="./media/6645aa8c024f7893371eb7ac-1764846840046.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

Windows uses a page file as an extra virtual memory space when the physical RAM becomes full. This helps to prevent slowdowns or application crashes when the system runs out of memory. You can view or modify the page file by navigating to the `Advanced` option at the top and clicking `Settings` under the `Performance` tab.

<figure class="md-figure"><img src="./media/6645aa8c024f7893371eb7ac-1764846840021.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

So after clicking the Settings, you will get the Performance Options window, as can be seen below:

<figure class="md-figure"><img src="./media/6645aa8c024f7893371eb7ac-1764846840008.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

#### Lab
### Questions

1. What is the name of the service that lists Systems Internals as the manufacturer?

- Find System Internals on the Manufacturer column

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-08-13-24-56-1.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

2. Whom is the Windows license registered to?

- In the tools section, I launched the About Windows tool

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-08-13-27-08.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

 Then Launch:
 

<figure class="md-figure"><img src="./media/pasted-image-20261108132832.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

3. What is the command for Windows Troubleshooting?

- We can find this in the Tools tab
C:\Windows\System32\control.exe /name Microsoft.Troubleshooting

<figure class="md-figure"><img src="./media/pasted-image-20261108132950.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

4. What command will open the Control Panel? (The answer is the name of .exe, not the full path)

- The answer is in the Tools section
-> control.exe

<figure class="md-figure"><img src="./media/pasted-image-20261108133544.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Change UAC 

his slider has four security levels, each of which controls how Windows alerts you when apps or users try to make changes at the system level. They fall into four standard categories as explained below:

- **Always notify:** This is the highest security. Windows notifies you whenever any apps or you yourself try to make changes, and the desktop dims (Secure Desktop).
    
- **Notify for apps**: Windows notifies only when _apps_ try to make changes, but not when you change Windows settings. This option is enabled by default.
    
- **Notify without dimming:** Same as above (Notify for apps), but this time the screen does not dim. 
    
- **Never notify:** Notifications are turned off. Windows won’t warn you about any changes made by you or any apps. 
    

You can find the current level by looking at the position of the slider in the `User Account Control settings` window, as shown below:

<figure class="md-figure"><img src="./media/uac.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

### Questions
- What is the command to open User Account Control Settings? (The answer is the name of the .exe file, not the full path)
UserAccountControlSettings.exe

<figure class="md-figure"><img src="./media/pasted-image-20261108133911.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Computer Management
The **Computer Management** (`compmgmt`) utility has three primary sections: System Tools, Storage, and Services and Applications.

<figure class="md-figure"><img src="./media/pasted-image-20261108134148.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

**System Tools**

Let's start with **Task Scheduler**. Per Microsoft, with Task Scheduler, we can create and manage common tasks that our computer will carry out automatically at the times we specify.
A task can run an application, a script, etc., and tasks can be configured to run at any point. A task can run at log in or at log off. Tasks can also be configured to run on a specific schedule, for example, every five mins.

Next is **Event Viewer**.
Event Viewer has three panes.

<figure class="md-figure"><img src="./media/pasted-image-20261108134437.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

1. The pane on the left provides a hierarchical tree listing of the event log providers. (as shown in the image above)
2. The pane in the middle will display a general overview and summary of the events specific to a selected provider.
3. The pane on the right is the actions pane.

**Shared Folders** is where you will see a complete list of shares and folders shared that others can connect to.

<figure class="md-figure"><img src="./media/pasted-image-20261108134556.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

The **Local Users and Groups** is `lusrmgr.msc`

<figure class="md-figure"><img src="./media/pasted-image-20261108134659.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

**Device Manager** allows us to view and configure the hardware, such as disabling any hardware attached to the computer.

<figure class="md-figure"><img src="./media/pasted-image-20261108134808.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

**Services and Applications**

Recall from the previous task, a service is a special type of application that runs in the background. You can see all the services and their statuses by clicking the Services button given under the Services and Applications section, as shown below:

<figure class="md-figure"><img src="./media/pasted-image-20261108135143.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261108135152.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Answer the questions below

### Questions
What is the command to open Computer Management?  
(The answer is the name of the .msc file, not the full path)
compmgmt.msc

<figure class="md-figure"><img src="./media/pasted-image-20261108135354.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

### Questions
When is the `npcapwatchdog` scheduled task set to run at?
At system startup

<figure class="md-figure"><img src="./media/pasted-image-20261108135505.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

### Questions
What is the name of the hidden folder that is shared?
sh4r3dF0Ld3r

<figure class="md-figure"><img src="./media/pasted-image-20261108135558.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## System Information

`msinfo32` tool
Per Microsoft, "_Windows includes a tool called Microsoft System Information (Msinfo32.exe).  This tool gathers information about your computer and displays a comprehensive view of your hardware, system components, and software environment, which you can use to diagnose computer issues._"

The  information in **System Summary** is divided into three sections:

- **Hardware Resources**
- **Components**
- **Software Environment**

<figure class="md-figure"><img src="./media/pasted-image-20261108140128.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

Launch

<figure class="md-figure"><img src="./media/pasted-image-20261108140240.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261108140509.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261108140541.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261108140614.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

Click on `Environment Variables` to see the assigned values for the lab machine.

<figure class="md-figure"><img src="./media/pasted-image-20261108140700.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Answer the questions below
### Questions
What is the command to open System Information? (The answer is the name of the .exe file, not the full path)
-> msinfo32.exe

<figure class="md-figure"><img src="./media/pasted-image-20261108140931.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

### Questions
What is listed under System Name?
-> THM-WINFUN2

<figure class="md-figure"><img src="./media/pasted-image-20261108141028.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

### Questions
Under Environment Variables, what is the value for ComSpec?
-> %SystemRoot%\system32\cmd.exe

<figure class="md-figure"><img src="./media/pasted-image-20261108141135.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Command Prompt

Let's start with a few simple commands, such as `hostname` and `whoami`.

<figure class="md-figure"><img src="./media/pasted-image-20261108141418.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

A command used often is `ipconfig`. This command will show the network address settings for the computer.

<figure class="md-figure"><img src="./media/pasted-image-20261108141457.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

A  command to retrieve the help manual for a command is `/?`.

For example, to see the help manual for **ipconfig**, you can use the following command: `ipconfig /?`

<figure class="md-figure"><img src="./media/pasted-image-20261108141610.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

**Note**: To clear the command prompt screen, the command is `cls`.

The next command is `netstat`, this command will display protocol statistics and current TCP/IP network connections.

<figure class="md-figure"><img src="./media/pasted-image-20261108141748.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Answer the questions below

### Questions
In System Configuration, what is the full command for Internet Protocol Configuration?
-> C:\Windows\System32\cmd.exe /k %windir%\system32\ipconfig.exe

<figure class="md-figure"><img src="./media/pasted-image-20261108141952.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

### Questions
For the ipconfig command, how do you show detailed information?
-> ipconfig /all

## Registry Editor
The **Windows Registry** (per Microsoft) is a central hierarchical database used to store information necessary to configure the system for one or more users, applications, and hardware devices

The registry contains information that Windows continually references during operation, such as:

- Profiles for each user
- Applications installed on the computer and the types of documents that each can create
- Property sheet settings for folders and application icons
- What hardware exists on the system
- The ports that are being used.
**Warning**: The registry is for advanced computer users. Making changes to the registry can affect normal computer operations. 

There are various ways to view/edit the registry. One way is to use the **Registry Editor** (`regedit`).

<figure class="md-figure"><img src="./media/pasted-image-20261108142250.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Answer the questions below

### Question 
What is the command to open the Registry Editor? (The answer is the name of  the .exe file, not the full path)
-> regedt32.exe

<figure class="md-figure"><img src="./media/pasted-image-20261108142351.png" alt="Windows Fundamentals 2 — screenshot" loading="lazy" decoding="async" /></figure>
