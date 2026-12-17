---
title: "Windows PowerShell"
summary: "Why PowerShell works with objects rather than plain text: cmdlet syntax, file-system navigation, pipelines, system and network queries, and basic scripting."
date: 2026-11-12T18:45:25.472Z
platform: "TryHackMe"
difficulty: "Easy"
category: "Operating Systems"
os: "Windows"
tags: ["PowerShell", "Windows", "Cmdlets", "Piping", "Scripting"]
status: "solved"
draft: false
chain: []
---

## A Brief History of PowerShell

PowerShell was developed to overcome the limitations of existing command-line tools and scripting environments in Windows. In the early 2000s, as Windows was increasingly used in complex enterprise environments, traditional tools like `cmd.exe` and batch files fell short in automating and managing these systems. Microsoft needed a tool that could handle more sophisticated administrative tasks and interact with Windows’ modern APIs.

effrey Snover, a Microsoft engineer, realised that Windows and Unix handled system operations differently—Windows used structured data and APIs, while Unix treated everything as text files. This difference made porting Unix tools to Windows impractical. Snover’s solution was to develop an object-oriented approach, combining scripting simplicity with the power of the .NET framework. Released in 2006, PowerShell allowed administrators to automate tasks more effectively by manipulating objects, offering deeper integration with Windows systems.
## The Power in PowerShell

To fully grasp the power of PowerShell, we first need to understand what an **object** is in this context.

In programming, an **object** represents an item with **properties** (characteristics) and **methods** (actions). For example, a `car` object might have properties like `Color`, `Model`, and `FuelLevel`, and methods like `Drive()`, `HonkHorn()`, and `Refuel()`.

Similarly, in PowerShell, objects are fundamental units that encapsulate data and functionality, making it easier to manage and manipulate information. An object in PowerShell can contain file names, usernames or sizes as data (**properties**), and carry functions (**methods**) such as copying a file or stopping a process.

The traditional Command Shell’s basic commands are text-based, meaning they process and output data as plain text. Instead, when a **cmdlet** (pronounced _command-let_) is run in PowerShell, it returns objects that retain their properties and methods. This allows for more powerful and flexible data manipulation since these objects do not require additional parsing of text.

*Answer the questions below*
What do we call the advanced approach used to develop PowerShell?
-> `object-oriented`

## Power Shell Basics

### Launching PowerShell

PowerShell can be launched in several ways, depending on your needs and environment. If you are working on a Windows system from the graphical interface (GUI), these are some of the possible ways to launch it:

- **Start Menu**: Type `powershell` in the Windows Start Menu search bar, then click on `Windows PowerShell` or `PowerShell` from the results.
- **Run Dialog**: Press `Win + R` to open the `Run` dialog, type `powershell`, and hit `Enter`.
- **File Explorer**: Navigate to any folder, then type `powershell` in the address bar, and press `Enter`. This opens PowerShell in that specific directory.
- **Task Manager**: Open the Task Manager, go to `File > Run new task`, type `powershell`, and press `Enter`.

Alternatively, PowerShell can be launched from a Command Prompt (`cmd.exe`) by typing `powershell`, and pressing `Enter`.

In our case, where we only have access to the target VM’s Command Prompt, this is the method we’ll use.

<figure class="md-figure"><img src="./media/pasted-image-20261112181710.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

After PowerShell has launched, we’re presented with a `PS` (which stands for `PowerShell`) prompt in the current working directory.

### Basic Syntax: Verb-Noun

As previously mentioned, PowerShell commands are known as `cmdlets` (pronounced `command-lets`). They are much more powerful than the traditional Windows commands and allow for more advanced data manipulation.

Cmdlets follow a consistent `Verb-Noun` naming convention. This structure makes it easy to understand what each cmdlet does. The `Verb` describes the action, and the `Noun` specifies the object on which action is performed. For example:

- `Get-Content`: Retrieves (gets) the content of a file and displays it in the console.
- `Set-Location`: Changes (sets) the current working directory.

## Basic Cmdlets

To list all available cmdlets, functions, aliases, and scripts that can be executed in the current PowerShell session, we can use `Get-Command`. It’s an essential tool for discovering what commands one can use.

<figure class="md-figure"><img src="./media/pasted-image-20261112181911.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

For each `CommandInfo` object retrieved by the cmdlet, some essential information (properties) is displayed on the console. It’s possible to filter the list of commands based on displayed property values. For example, if we want to display only the available commands of type “function”, we can use `-CommandType "Function"`, as shown below:

<figure class="md-figure"><img src="./media/pasted-image-20261112182015.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

We will learn more efficient ways to filter output from cmdlets in the upcoming tasks.

Another essential cmdlet to keep in our tool belt is `Get-Help`: it provides detailed information about cmdlets, including usage, parameters, and examples. It’s the go-to cmdlet for learning how to use PowerShell commands.

*Answer the questions below*

How would you retrieve a list of commands that **start with** the verb `Remove`? [for the sake of this question, avoid the use of quotes (" or ') in your answer]
-> `Get-Command -Name Remove*`
What cmdlet has its traditional counterpart `echo` as an alias?
->`Write-Output`

<figure class="md-figure"><img src="./media/pasted-image-20261112184335.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

What is the command to retrieve some example usage for the cmdlet `New-LocalUser`?
-> `Get-Help New-LocalUser -examples`

<figure class="md-figure"><img src="./media/pasted-image-20261112184150.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

## Navigating the File System and Working with Files

PowerShell provides a range of cmdlets for navigating the file system and managing files, many of which have counterparts in the traditional Windows CLI.

Similar to the `dir` command in Command Prompt (or `ls` in Unix-like systems), `Get-ChildItem` lists the files and directories in a location specified with the `-Path` parameter. It can be used to explore directories and view their contents. If no `Path` is specified, the cmdlet will display the content of the current working directory.

<figure class="md-figure"><img src="./media/pasted-image-20261112184748.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

To navigate to a different directory, we can use the `Set-Location` cmdlet. It changes the current directory, bringing us to the specified path, akin to the `cd` command in Command Prompt.

<figure class="md-figure"><img src="./media/pasted-image-20261112184953.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

While the traditional Windows CLI uses separate commands to create and manage different items like directories and files, PowerShell simplifies this process by providing a single set of cmdlets to handle the creation and management of both files and directories.

To create an item in PowerShell, we can use `New-Item`. We will need to specify the path of the item and its type (whether it is a file or a directory).

<figure class="md-figure"><img src="./media/pasted-image-20261112185846.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Similarly, the `Remove-Item` cmdlet removes both directories and files, whereas in Windows CLI we have separate commands `rmdir` and `del`.

<figure class="md-figure"><img src="./media/pasted-image-20261112190711.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261112190847.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

We can copy or move files and directories alike, using respectively `Copy-Item` (equivalent to `copy`) and `Move-Item` (equivalent to `move`).

<figure class="md-figure"><img src="./media/pasted-image-20261112191323.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*

What cmdlet can you use instead of the traditional Windows command `type`?
-> Get-Content

<figure class="md-figure"><img src="./media/pasted-image-20261112191615.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

What PowerShell command would you use to display the content of the "C:\Users" directory? [for the sake of this question, avoid the use of quotes (" or ') in your answer]
-> ` Get-ChildItem -Path C:\Users`

How many items are displayed by the command described in the previous question?
-> `4`

<figure class="md-figure"><img src="./media/pasted-image-20261112193137.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

## Piping, Filtering, and Sorting Data

**Piping** is a technique used in command-line environments that allows the output of one command to be used as the input for another. This creates a sequence of operations where the data flows from one command to the next. Represented by the `|` symbol, piping is widely used in the Windows CLI, as introduced earlier in this module, as well as in Unix-based shells.

In PowerShell, piping is even more powerful because it passes **objects** rather than just text. These objects carry not only the data but also the properties and methods that describe and interact with the data.

For example, if you want to get a list of files in a directory and then sort them by size, you could use the following command in PowerShell:

<figure class="md-figure"><img src="./media/pasted-image-20261112194209.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Here, `Get-ChildItem` retrieves the files (as objects), and the pipe (`|`) sends those file objects to `Sort-Object`, which then sorts them by their `Length` (size) property. This object-based approach allows for more detailed and flexible command sequences.

In the example above, we have leveraged the `Sort-Object` cmdlet to sort objects based on specified properties. Beyond sorting, PowerShell provides a set of cmdlets that, when combined with piping, allow for advanced data manipulation and analysis.

To filter objects based on specified conditions, returning only those that meet the criteria, we can use the `Where-Object` cmdlet. For instance, to list only `.txt` files in a directory, we can use:

<figure class="md-figure"><img src="./media/pasted-image-20261112194225.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Here, `Where-Object` filters the files by their `Extension` property, ensuring that only files with extension equal (`-eq`) to `.txt` are listed.

The operator `-eq` (i.e. "**equal to**") is part of a set of **comparison operators** that are shared with other scripting languages (e.g. Bash, Python). To show the potentiality of the PowerShell's filtering, we have selected some of the most useful operators from that list:

- `-ne`: "**not equal**". This operator can be used to exclude objects from the results based on specified criteria.
- `-gt`: "**greater than**". This operator will filter only objects which exceed a specified value. It is important to note that this is a strict comparison, meaning that objects that are equal to the specified value will be excluded from the results.
- `-ge`: "**greater than or equal to**". This is the non-strict version of the previous operator. A combination of `-gt` and `-eq`.
- `-lt`: "**less than**". Like its counterpart, "greater than", this is a strict operator. It will include only objects which are strictly below a certain value.
- `-le`: "**less than or equal to**". Just like its counterpart `-ge`, this is the non-strict version of the previous operator. A combination of `-lt` and `-eq`.

Below, another example shows that objects can also be filtered by selecting properties that match (`-like`) a specified pattern:

<figure class="md-figure"><img src="./media/pasted-image-20261112194243.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261112194243.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

The next filtering cmdlet, `Select-Object`, is used to select specific properties from objects or limit the number of objects returned. It’s useful for refining the output to show only the details one needs.

<figure class="md-figure"><img src="./media/pasted-image-20261112194257.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

The cmdlets pipeline can be extended by adding more commands, as the feature isn’t limited to just piping between two cmdlets. As an exercise, try and build a pipeline of cmdlets to sort and filter the output with the goal of displaying the largest file in the `C:\Users\captain\Documents\captain-cabin` directory.

<figure class="md-figure"><img src="./media/pasted-image-20261112194406.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

The last in this set of filtering cmdlets is `Select-String`. This cmdlet searches for text patterns within files, similar to `grep` in Unix-based systems or `findstr` in Windows Command Prompt. It’s commonly used for finding specific content within log files or documents.

<figure class="md-figure"><img src="./media/pasted-image-20261112194333.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*
How would you retrieve the items in the current directory with size greater than 100? [for the sake of this question, avoid the use of quotes (" or ') in your answer]

-> `Get-ChildItem | Where-Object -Property length -gt 100`

## System and Network Information

The `Get-ComputerInfo` cmdlet retrieves comprehensive system information, including operating system information, hardware specifications, BIOS details, and more. It provides a snapshot of the entire system configuration in a single command. Its traditional counterpart `systeminfo` retrieves only a small set of the same details.

<figure class="md-figure"><img src="./media/pasted-image-20261112195143.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Essential for managing user accounts and understanding the machine’s security configuration, `Get-LocalUser` lists all the local user accounts on the system. The default output displays, for each user, username, account status, and description.

<figure class="md-figure"><img src="./media/pasted-image-20261112195206.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Similar to the traditional `ipconfig` command, the following two cmdlets can be used to retrieve detailed information about the system’s network configuration.

`Get-NetIPConfiguration` provides detailed information about the network interfaces on the system, including IP addresses, DNS servers, and gateway configurations.

<figure class="md-figure"><img src="./media/pasted-image-20261112195227.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

In case we need specific details about the IP addresses assigned to the network interfaces, the `Get-NetIPAddress` cmdlet will show details for all IP addresses configured on the system, including those that are not currently active.

<figure class="md-figure"><img src="./media/pasted-image-20261112195256.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*

Other than your current user and the default "Administrator" account, what other user is enabled on the lab machine?
-> `p1r4t3`

<figure class="md-figure"><img src="./media/pasted-image-20261112195801.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

This lad has hidden his account among the others with no regard for our beloved captain! What is the motto he has so bluntly put as his account's description?
-> `A merry life and a short one.`

<figure class="md-figure"><img src="./media/pasted-image-20261112195906.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Now a small challenge to put it all together. This shady lad that we just found hidden among the local users has his own home folder in the "C:\Users" directory.   
Can you navigate the filesystem and find the hidden treasure inside this pirate's home?
-> ` THM{p34rlInAsh3ll}`

<figure class="md-figure"><img src="./media/pasted-image-20261112200144.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261112200201.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261112200213.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

## Real-Time System Analysis

To gather more advanced system information, especially concerning dynamic aspects like running processes, services, and active network connections, we can leverage a set of cmdlets that go beyond static machine details.

`Get-Process` provides a detailed view of all currently running processes, including CPU and memory usage, making it a powerful tool for monitoring and troubleshooting.

<figure class="md-figure"><img src="./media/pasted-image-20261112200359.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Similarly, `Get-Service` allows the retrieval of information about the status of services on the machine, such as which services are running, stopped, or paused. It is used extensively in troubleshooting by system administrators, but also by forensics analysts hunting for anomalous services installed on the system.

<figure class="md-figure"><img src="./media/pasted-image-20261112200514.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

To monitor active network connections, `Get-NetTCPConnection` displays current TCP connections, giving insights into both local and remote endpoints. This cmdlet is particularly handy during an incident response or malware analysis task, as it can uncover hidden backdoors or established connections towards an attacker-controlled server.

<figure class="md-figure"><img src="./media/pasted-image-20261112200658.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Additionally, we are going to mention `Get-FileHash` as a useful cmdlet for generating file hashes, which is particularly valuable in incident response, threat hunting, and malware analysis, as it helps verify file integrity and detect potential tampering.

<figure class="md-figure"><img src="./media/pasted-image-20261112200714.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

You can also view the Alternate Data Streams (ADS) attached to a file through PowerShell as shown below:

<figure class="md-figure"><img src="./media/pasted-image-20261112200823.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

In the output above, you can see two streams that are attached to the file `C:\House\house_log.txt`:

1. `:$DATA` is the default data stream of every NTFS file. It contains the normal file contents and is not an ADS.
    
2. `housinginginfo` is the Alternate Data Stream (ADS) added to this file. It appears as `house_log.txt:housinginfo`, which means an extra hidden stream named housinginfo is attached to this file.

*Answer the questions below*
In the previous task, you found a marvellous treasure carefully hidden in the lab machine. What is the hash of the file that contains it?
-> `71FC5EC11C2497A32F8F08E61399687D90ABE6E204D2964DF589543A613F3E08`

<figure class="md-figure"><img src="./media/pasted-image-20261112201941.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

What property retrieved by default by `Get-NetTCPConnection` contains information about the process that has started the connection?
-> `OwningProcess`

It's time for another small challenge. Some vital service has been installed on this pirate ship to guarantee that the captain can always navigate safely. But something isn't working as expected, and the captain wonders why. Investigating, they find out the truth, at last: the service has been tampered with! The shady lad from before has modified the service `DisplayName` to reflect his very own motto, the same that he put in his user description.
With this information and the PowerShell knowledge you have built so far, can you find the service name?
-> `p1r4t3-s-compass`

<figure class="md-figure"><img src="./media/pasted-image-20261112203104.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

Get-Service

## Scripting

**Scripting** is the process of writing and executing a series of commands contained in a text file, known as a script, to automate tasks that one would generally perform manually in a shell, like PowerShell.

Simply speaking, scripting is like giving a computer a to-do list, where each line in the script is a task that the computer will carry out automatically. This saves time, reduces the chance of errors, and allows to perform tasks that are too complex or tedious to do manually. As you learn more about shells and scripting, you’ll discover that scripts can be powerful tools for managing systems, processing data, and much more.

Learning scripting with PowerShell goes beyond the scope of this room. Nonetheless, we must understand that its power makes it a crucial skill across all cyber security roles.

- For **blue team** professionals such as incident responders, malware analysts, and threat hunters, PowerShell scripts can automate many different tasks, including log analysis, detecting anomalies, and extracting indicators of compromise (IOCs). These scripts can also be used to reverse-engineer malicious code (malware) or automate the scanning of systems for signs of intrusion.
    
- For the **red team**, including penetration testers and ethical hackers, PowerShell scripts can automate tasks like system enumeration, executing remote commands, and crafting obfuscated scripts to bypass defences. Its deep integration with all types of systems makes it a powerful tool for simulating attacks and testing systems’ resilience against real-world threats.
    
- Staying in the context of cyber security, **system administrators** benefit from PowerShell scripting for automating integrity checks, managing system configurations, and securing networks, especially in remote or large-scale environments. PowerShell scripts can be designed to enforce security policies, monitor systems health, and respond automatically to security incidents, thus enhancing the overall security posture.
    

Whether used defensively or offensively, PowerShell scripting is an essential capability in the cyber security toolkit.

Before concluding this task about scripting, we can’t go without mentioning the `Invoke-Command` cmdlet.

`Invoke-Command` is essential for executing commands on remote systems, making it fundamental for system administrators, security engineers and penetration testers. `Invoke-Command` enables efficient remote management and—combining it with scripting—automation of tasks across multiple machines. It can also be used to execute payloads or commands on target systems during an engagement by penetration testers—or attackers alike.

Let us discover some example usage for this powerful cmdlet by consulting the `Get-Help` "examples" page:

<figure class="md-figure"><img src="./media/pasted-image-20261112203241.png" alt="Windows PowerShell — screenshot" loading="lazy" decoding="async" /></figure>

The first two examples provided by the `Get-Help` "examples" page and reported above are enough to grasp the simplicity and power of the `Invoke-Command` cmdlet.

The first example shows how the cmdlet can be very easily combined with any custom script to automate tasks on remote computers.

The second example demonstrates that we don't need to know how to script to benefit from the power of `Invoke-Command`. In fact, by appending the `-ScriptBlock { ... }` parameter to the cmdlet's syntax, we can execute any command (or sequence of commands) on the remote computer. The result would be the same as if we were typing the commands in a local PowerShell session on the remote computer itself.

*Answer the questions below*
What is the syntax to execute the command `Get-Service` on a remote computer named "RoyalFortune"? Assume you don't need to provide credentials to establish the connection. [for the sake of this question, avoid the use of quotes (" or ') in your answer]
-> `Invoke-Command -ComputerName RoyalFortune -ScriptBlock { GET-Service }
