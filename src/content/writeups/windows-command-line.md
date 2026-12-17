---
title: "Windows Command Line"
summary: "Using cmd.exe to inspect system and network configuration, troubleshoot connectivity, manage files and disks, and check running processes and services."
date: 2026-11-12T15:40:21.885Z
platform: "TryHackMe"
difficulty: "Easy"
category: "Operating Systems"
os: "Windows"
tags: ["Windows", "Command Prompt", "Networking", "File System", "Processes"]
status: "solved"
draft: false
chain: []
---

There are many other advantages to using a CLI besides speed and efficiency. We will mention a few:

- **Lower resource usage**: CLIs require fewer system resources than graphics-intensive GUIs. In other words, you can run your CLI system on older hardware or systems with limited memory. If you are using cloud computing, your system will require lower resources, which in turn will lower your bill.
- **Automation**: While you can automate GUI tasks, creating a batch file or script with the commands you need to repeat is much easier.
- **Remote management**: CLI makes it very convenient to use SSH to manage a remote system such as a server, router, or an IoT device. This approach works well on slow network speeds and systems with limited resources.
## Learning Objectives

The purpose of this room is to teach you how to use MS Windows Command Prompt `cmd.exe`, the default command-line interpreter in the Windows environment. We will learn how to use the command line to:

- Display basic system information
- Check and troubleshoot network configuration
- Manage files and folders
- Check running processes

#### Establishing an SSH Connection from the AttackBox

If this is the first time you initiate an SSH connection from the AttackBox to a target system, the steps are shown in the screenshot below, and they are the following:

1. Start the AttackBox’s terminal by clicking the terminal icon marked with 1.
2. To connect to the target VM, issue the command `ssh user@10.112.152.194` as `user` is the username in this case.
3. Because this is your first time connecting to this target VM, you will be asked to trust this connection. Answer with **yes** as marked with 3.
4. Enter your password `Tryhackme123!`. Please note that the password will not appear as you type it.

<figure class="md-figure"><img src="./media/pasted-image-20261112163330.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*
What is the default command line interpreter in the Windows environment?
->cmd.exe

# Basic System Information

Before issuing commands, we should note that we can only issue the commands within the Windows Path. You can issue the command `set` to check your path from the command line. The terminal output below shows the path where MS Windows will execute commands, as indicated by the line starting with `Path=`.
بمعني ان أي امر بتكتبه لازم يكون موجود في path وعلشان تشوف كل الpaths بتكتب `set`

<figure class="md-figure"><img src="./media/pasted-image-20261112163850.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

Let’s use the `ver` command to determine the operating system (OS) version. The terminal below shows an example output.

<figure class="md-figure"><img src="./media/pasted-image-20261112163947.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

Enough warming up. Let’s discover more in-depth information about the system. We can run the `systeminfo` command to list various information about the system such as OS information, system details, processor and memory. The terminal below shows a snippet of the displayed output.

`user@WINSRV2022-CORE C:\Users\user>systeminfo`

`Host Name:                 WINSRV2022-CORE`
`OS Name:                   Microsoft Windows Server 2022 Datacenter`
`OS Version:                10.0.20348 N/A Build 20348`
`OS Manufacturer:           Microsoft Corporation`
`OS Configuration:          Standalone Server`
`OS Build Type:             Multiprocessor Free`
`Registered Owner:          Windows User`
`Registered Organization:`
`Product ID:                00454-60000-00001-AA763`
`Original Install Date:     4/23/2024, 7:36:29 PM`
`System Boot Time:          11/12/2026, 2:27:16 PM`
`System Manufacturer:       Amazon EC2`
`System Model:              t3.small`
`System Type:               x64-based PC`
`Processor(s):              1 Processor(s) Installed.`
                           `[01]: Intel64 Family 6 Model 85 Stepping 7 GenuineIntel ~2500 Mhz`
`BIOS Version:              Amazon EC2 1.0, 10/16/2017`
`Windows Directory:         C:\Windows`
`System Directory:          C:\Windows\system32`
`Boot Device:               \Device\HarddiskVolume1`
`System Locale:             en-us;English (United States)`
`Input Locale:              en-us;English (United States)`
`Time Zone:                 (UTC+00:00) Dublin, Edinburgh, Lisbon, London`      
`Total Physical Memory:     1,894 MB`
`Available Physical Memory: 953 MB`
`Virtual Memory: Max Size:  2,214 MB`
`Virtual Memory: Available: 1,153 MB`
`Virtual Memory: In Use:    1,061 MB`
`Page File Location(s):     C:\pagefile.sys`
`Domain:                    WORKGROUP`
`Logon Server:              N/A`
`Hotfix(s):                 3 Hotfix(s) Installed.`
                           `[01]: KB5041948`
                           `[02]: KB5041160`
                           `[03]: KB5041590`
`Network Card(s):           1 NIC(s) Installed.`
                           `[01]: Amazon Elastic Network Adapter`
                                 `Connection Name: Ethernet`
                                 `DHCP Enabled:    Yes`
                                 `DHCP Server:     10.112.128.1`
                                 `IP address(es)`
                                 `[01]: 10.112.152.194`
                                 `[02]: fe80::4da4:20f:5324:69c4`
`Hyper-V Requirements:      A hypervisor has been detected. Features required for Hyper-V will not be displayed.`

Before moving on, it is good to mention a couple of tricks.

First, you can pipe it through `more` if the output is too long. Then, you can view it page after page by pressing the space bar button. To demonstrate this, try running `driverquery` and compare it with running `driverquery | more`. In the latter, you can display the output page by page and you can exit it using `CTRL + C`.

- `help` - Provides help information for a specific command
- `cls` - Clears the Command Prompt screen.

*Answer the questions below*

What is the OS version of the Windows VM?
-> `10.0.20348.2655`
What is the hostname of the Windows VM?
-> `WINSRV2022-CORE`

# Network Troubleshooting

Most of us are used to looking up MS Windows network configuration from the GUI interface. The command-line interface provides many networking-related commands to look up your current configuration, check ongoing connections, and troubleshoot networking issues.

### Network Configuration

You can check your network information using `ipconfig`. The terminal output below shows our IP address, subnet mask, and default gateway.

<figure class="md-figure"><img src="./media/pasted-image-20261112164431.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

You can also use `ipconfig /all` for more information about your network configuration. As shown in the terminal below, we can view our DNS servers and confirm that DHCP is enabled.
           `C:\>ipconfig /all`

`Ethernet adapter Ethernet 3:`

   `Connection-specific DNS Suffix  . : eu-west-1.compute.internal`
   `Description . . . . . . . . . . . : Amazon Elastic Network Adapter`
   `Physical Address. . . . . . . . . : 02-B7-DF-1D-0D-99`
   `DHCP Enabled. . . . . . . . . . . : Yes`
   `Autoconfiguration Enabled . . . . : Yes`
   `Link-local IPv6 Address . . . . . : fe80::90df:4861:ba40:f2a8%4(Preferred)` 
   `IPv4 Address. . . . . . . . . . . : 10.10.230.237(Preferred)` 
   `Subnet Mask . . . . . . . . . . . : 255.255.0.0`
   `Lease Obtained. . . . . . . . . . : Wednesday, May 1, 2024 2:38:05 PM`
   `Lease Expires . . . . . . . . . . : Wednesday, May 1, 2024 4:08:07 PM`
   `Default Gateway . . . . . . . . . : 10.10.0.1`
   `DHCP Server . . . . . . . . . . . : 10.10.0.1`
   `DHCPv6 IAID . . . . . . . . . . . : 134353458`
   `DHCPv6 Client DUID. . . . . . . . : 00-01-00-01-27-E3-D1-2B-0E-F8-30-D0-72-3F`
   `DNS Servers . . . . . . . . . . . : 10.0.0.2`
   `NetBIOS over Tcpip. . . . . . . . : Enabled`

### Network Troubleshooting

One common troubleshooting task is checking if the server can access a particular server on the Internet. The command syntax is `ping target_name`. Inspired by ping-pong, we send a specific ICMP packet and listen for a response. If a response is received, we know that we can reach the target and that the target can reach us.

Let’s find out if we reach `example.com`. In the terminal output below, we can see that we have successfully received four replies. Furthermore, we got some statistics; for instance, the average round trip time is 78 milliseconds.

<figure class="md-figure"><img src="./media/pasted-image-20261112164644.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

Another valuable tool for troubleshooting is `tracert`, which stands for _trace route_. The command `tracert target_name` traces the network route traversed to reach the target. Without getting into more details, it expects the routers on the path to notify us if they drop a packet because its time-to-live (TTL) has reached zero. The terminal output below shows that we passed through 15 routers before reaching our target.

<figure class="md-figure"><img src="./media/pasted-image-20261112164756.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

### More Networking Commands

One networking command worth knowing is `nslookup`. It looks up a host or domain and returns its IP address. The syntax `nslookup example.com` will look up `example.com` using the default name server; however, `nslookup example.com 1.1.1.1` will use the name server `one.one.one.one`. The terminal below shows the output of both commands. The results are identical; however, you can see that the answers were retrieved from different name servers.

<figure class="md-figure"><img src="./media/pasted-image-20261112164852.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

The final networking command we will cover in this room is `netstat`. This command displays current network connections and listening ports. A basic `netstat` command with no arguments will show you established connections, as shown below. In this case, we only have one SSH connection; we figured out it is SSH because it is bound to port 22.

<figure class="md-figure"><img src="./media/pasted-image-20261112164908.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

If you are curious about the other options, run `netstat /?` to display the help page. We opted for the following options:

- `-a` displays all established connections and listening ports
- `-b` shows the program associated with each listening port and established connection
- `-o` reveals the process ID (PID) associated with the connection
- `-n` uses a numerical form for addresses and port numbers

We combine these four options and execute the `netstat -abon` command. The result is quite long, but we display the first few lines in the terminal below. It is clear now that the executable `sshd.exe` is responsible for listening for incoming connections on port 22, as shown in the first line. We can also see the process ID (PID) associated with each connection.

<figure class="md-figure"><img src="./media/pasted-image-20261112165020.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

*Answer the questions below*
Which command can we use to look up the server’s physical address (MAC address)?
-> `ipconfig /all`

What is the name of the service listening on port 135?
--> 
: we will execute `netstat -abon`

- `-a` displays all established connections and listening ports
- `-b` shows the program associated with each listening port and established connection
- `-o` reveals the process ID (PID) associated with the connection
- `-n` uses a numerical form for addresses and port numbers

<figure class="md-figure"><img src="./media/pasted-image-20261112170525.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

-> The answer is `RpcSs`

What is the name of the service listening on port 3389?

<figure class="md-figure"><img src="./media/pasted-image-20261112170703.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

-> The answer is `TermService`

# File and Disk Management

### Working With Directories

You can use `cd` without parameters to display the current drive and directory. It is the equivalent of asking the system, _where am I?_

You can view the child directories using `dir`.

<figure class="md-figure"><img src="./media/pasted-image-20261112171010.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

Note that you can use the following options with `dir`:

- `dir /a` - Displays hidden and system files as well.
- `dir /s` - Displays files in the current directory and all subdirectories.

You can type `tree` to visually represent the child directories and subdirectories.

<figure class="md-figure"><img src="./media/pasted-image-20261112171329.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

You can change to any directory by using the command `cd target_directory`; this is equivalent to double-clicking the `target_directory` on your desktop. Furthermore, you can use `cd ..` to go up one level. An example is shown in the terminal output below.

<figure class="md-figure"><img src="./media/pasted-image-20261112171548.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

To create a directory, use `mkdir directory_name`; `mkdir` stands for _make directory_. To delete a directory, use `rmdir directory_name`; `rmdir` stands for _remove directory_. The terminal output below shows creating and deleting a directory.

<figure class="md-figure"><img src="./media/pasted-image-20261112171820.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261112171844.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

## Working With Files

You are working with the command line. You are curious about the contents of a particular text file. You can easily view text files with the command `type`. This command will dump the contents of the text file on the screen; this is convenient for files that fit within your terminal window. You might want to consider `more` for longer text files. This command will display enough text file contents to fill your terminal window. In other words, for long text files, `more` will display a single page and wait for you to press `Spacebar` to move by one page (flip the page) or `Enter` to move by one line.

The `copy` command allows you to copy files from one location to another. The following terminal output provides an example.

<figure class="md-figure"><img src="./media/pasted-image-20261112172331.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

Similarly, you can move files using the `move` command. An example is shown in the terminal output below.

<figure class="md-figure"><img src="./media/pasted-image-20261112172350.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

Finally, we can delete a file using `del` or `erase`.

<figure class="md-figure"><img src="./media/pasted-image-20261112172405.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

We can use the wildcard character `*` to refer to multiple files. For example, `copy *.md C:\Markdown` will copy all files with the extension `md` to the directory `C:\Markdown`.

Time to put these commands to work. The question below asks you to find a file called Hunt inside a folder called Treasure at the top of the C drive. Start at the root with `cd \` and use `dir` to look around. When you find the folder, move into it with `cd` and use `type` to read the file. If a command seems stuck, press Ctrl+C and try again.

*Answer the questions below*

What are the file’s contents in C:\Treasure\Hunt?
:THM{CLI_POWER}

<figure class="md-figure"><img src="./media/pasted-image-20261112172456.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

## Task and Process Management

We can list the running processes using `tasklist`.

<figure class="md-figure"><img src="./media/pasted-image-20261112172715.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

Some filtering is helpful because the output is expected to be very long. You can check all available filters by displaying the help page using `tasklist /?`. Let’s say that we want to search for tasks related to `sshd.exe`, we can do that with the command `tasklist /FI "imagename eq sshd.exe"`. Note that `/FI` is used to set the filter _image name equals_ `sshd.exe`.

<figure class="md-figure"><img src="./media/pasted-image-20261112172859.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

With the process ID (PID) known, we can terminate any task using `taskkill /PID target_pid`. For example, if we want to kill the process with PID `4567`, we would issue the command `taskkill /PID 4567`.

*Answer the questions below*

Which tasklist command, using a filter on the image name, lists the processes for notepad.exe? Type the full command as shown in the example above, with the quotes.
->`tasklist /FI "imagename eq notepad.exe"`

What command can you use to kill the process with PID 1516?
`taskkill /PID 1516`

## Conclusion

We intentionally omitted a few common commands as we didn’t see a real value for including them in a beginner room. We mention them below so that you know that the command line can be used for other tasks.

- `chkdsk`: checks the file system and disk volumes for errors and bad sectors.
- `driverquery`: displays a list of installed device drivers.
- `sfc /scannow`: scans system files for corruption and repairs them if possible.

It is important to remember all the commands covered in the previous tasks; moreover, it is equally important to know that `/?` can be used with most commands to display a help page.

In this room, we used the command `more` in two ways:

- Display text files: `more file.txt`
- Pipe long output to view it page by page: `some_command | more`

Equipped with this knowledge, we now know how to display the help page of a new command and how to display long output one page at a time.

*Answer the questions below*

The command `shutdown /s` can shut down a system. What is the command you can use to restart a system?
->`shutdown /r`

<figure class="md-figure"><img src="./media/pasted-image-20261112173850.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>

What command can you use to abort a scheduled system shutdown?
->`shutdown /a`

<figure class="md-figure"><img src="./media/pasted-image-20261112174009.png" alt="Windows Command Line — screenshot" loading="lazy" decoding="async" /></figure>
