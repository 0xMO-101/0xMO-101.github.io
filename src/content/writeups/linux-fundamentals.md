---
title: "Linux Fundamentals 1 & 2"
summary: "Working on a Linux machine from the command line: navigation and file operations, common directories, users and permissions, SSH, and process management."
date: 2026-11-10T16:03:02.108Z
platform: "TryHackMe"
difficulty: "Easy"
category: "Operating Systems"
os: "Linux"
tags: ["Linux", "CLI", "SSH", "File System", "Permissions", "Processes"]
status: "solved"
draft: false
chain: []
---

# Linux Fundamentals 1

## Who are you on this machine?

| `whoami` | tells you who you are on the system        |
| -------- | ------------------------------------------ |
| `echo`   | output some specific text that is provided |

1-`whoami`   is important in Cyber security because you will often be changing users on the machine, which determines what you can and cannot do.

2-To echo the text "TryHackMe", we can use `echo TryHackMe`. For multiple words, we will need to wrap these in quotes. For example, `echo "hello world"`. Using `echo` is just the start of a very important skill in Cyber security: being able create output and sending it somewhere. You will get to see how this skill is further used in the upcoming tasks.

<figure class="md-figure"><img src="./media/pasted-image-20261103112144.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

-----------------------------------------------------------

| `ls`  | list what's in the current folder       |
| ----- | --------------------------------------- |
| `cd`  | change directory — move into a folder   |
| `cat` | show the contents of a file             |
| `pwd` | print working directory — "where am I?" |
## You'll need to...

1. Run `ls` to see what's in your home folder.

2. Use `cd` to change folder. We will want to use `ls` again to see what files are now in the folder we've entered (known as working directory).

3. Use `cat` to output the contents of any file.

4. Lost? Use `pwd` to see where we are within the system.

<figure class="md-figure"><img src="./media/pasted-image-20261103112417.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

-----------------------------------------------------------

| `find` | search for files by their name. For example, `find -name passwords.txt`     |
| ------ | --------------------------------------------------------------------------- |
| `grep` | searches _inside_ for text. For example, `grep "password123" passwords.txt` |

<figure class="md-figure"><img src="./media/pasted-image-20261103113523.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Lab

<figure class="md-figure"><img src="./media/pasted-image-20261103113631.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

| `&`  | Runs the command, but does not wait for it to finish before you can do anything else. The command runs in the backgorund, and is helpful for commands that might take a while to complete, or ones that you want to keep running. |
| ---- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `&&` | Runs both commands, but waits for the first command to finish first, before the next. Like a set of dominoes.                                                                                                                     |
| `>`  | Used to redirect output. We can take the output of a command and send it to a file. This operator will overwrite anything that exists in the file.                                                                                |
| `>>` | This redirector does the same thing, but instead of overwriting, it will just add the output to the bottom of the file.                                                                                                           |

-------------------------------------------------
# Linux Fundamentals 2

## How does remote access work (SSH)?

SSH (Secure Socket Shell) is a protocol that lets two devices talk to each other securely over a network. It protects whatever you send so it can't be read by anyone else when it's travelling across the internet, then the contents get revealed once it reaches the other machine. Which is a foundational thing that forms all of cyber security.

<figure class="md-figure"><img src="./media/154f110d35efe47d493df29cdb773109.svg" alt="Linux Fundamentals 1 &amp; 2 — diagram" loading="lazy" decoding="async" /></figure>

SSH allows us to login to computers remotely for us to use. This method is popular with Linux because often, these computers do not come with a desktop, so we must use the command line. As you will remember, the first computer that you launched is running in the background, so we will need to access this somehow.

## Logging in to your remote Linux computer

The command to use SSH to login to our remote computer is simple. We need two things:

- The IP address of the remote computer
- The username & password for an account that is on that remote computer.

# Lab
The details of these has been provded below.
### Credentials

| Username   | tryhackme      |
| ---------- | -------------- |
| Password   | tryhackme      |
| IP address | 10.114.186.146 |
Command to run in the terminal  `ssh tryhackme@10.114.186.146`

<figure class="md-figure"><img src="./media/pasted-image-20261103121811.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Using our `ls` example, `ls` informs us that there is only one folder named "folder1" as highlighted in the snippet below.

<figure class="md-figure"><img src="./media/pasted-image-20261103122153.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

However, after using the `-a` argument (short for `--all`), we now suddenly have an output with a few more files and folders such as ".hiddenfolder". Files and folders with "." are hidden files.

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-03-12-22-14-1.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Commands that allow arguments to be used will often have a `--help` argument. This argument will list the possible options that the command accepts, provide a brief description and example of how to use it.

<figure class="md-figure"><img src="./media/pasted-image-20261103122257.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Introducing the MAN(ual) page

The MAN(ual) pages are just like the instructions you get with your phone. It's a source of information on Linux machines which tells you the arguments available for a command.

To access this information, we can use the `man` command and then provide the command we want to read the documentation for. Using our `ls` example, we would use `man ls` to view the manual pages for `ls` like so:

<figure class="md-figure"><img src="./media/pasted-image-20261103122330.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

# Lab 
On the Linux computer, use `ls` with the `-a` argument to list the hidden folder on the machine. What is the name of the hidden folder?

<figure class="md-figure"><img src="./media/pasted-image-20261103122410.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

In part 1, we covered some of the most fundamental commands to interact with the filesystem on the Linux machine. For example, we covered how to list and find the contents of folders using `ls` and `find` and navigating the filesystem using `cd`.

However, in cyber secuity, you will find yourself having to interact with the filesystem in much more depth. In this task, we're going to learn some more commands for interacting with the filesystem to allow us to:

- create files and folders
- move files and folders
- delete files and folders

More specifically, you are going the learn following commands:

| **Command** | **Full Name**  | **Purpose**             |
| ----------- | -------------- | ----------------------- |
| touch       | touch          | Create file             |
| mkdir       | make directory | Create a folder         |
| cp          | copy           | Copy a file or folder   |
| mv          | move           | Move a file or folder   |
| rm          | remove         | Remove a file or folder |
## Creating Files and Folders

Creating files on Linux is simple. The `touch` command takes one argument - the name you want to give the file. So for example, `touch recipe`, will create a file called "recipe". Keep in mind that `touch` only creates a blank, empty file. If you want to add actual content to it, you'll need something else, like the `echo` command, or a text editor, which we will come onto in the next room.

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-03-12-25-10.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

This is a similar process for making a folder (directory), which just involves using the `mkdir` command and again providing the name that we want to assign to the folder. For example, creating the folder "mydirectory" using `mkdir mydirectory`.

<figure class="md-figure"><img src="./media/pasted-image-20261103122540.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Removing Files and Folders

`rm` is extraordinary out of the commands that we've covered so far. You can simply remove files using `rm`. However, you need to provide the `-R` argument alongside the name of the folder you wish to remove, like so:

<figure class="md-figure"><img src="./media/pasted-image-20261103122558.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Copying and Moving Files & Folders

Copying and moving files is a frequent thing you will be doing on Linux. Starting with `cp`, this command takes two arguments:

1. The name of the existing file
2. The name we wish to assign to the new file when copying

`cp` copies the entire contents of the existing file into a new file. In the screenshot below, we are copying "recipe" to "recipe2".

<figure class="md-figure"><img src="./media/pasted-image-20261103122618.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Moving a file uses the `mv` command, which also takes two arguments like _cp_. The difference is that `mv` doesn't copy the file, it moves or renames the original. You can use it to move a file into a different folder, or to rename a file or folder in place.

For example, running `mv recipe recipe2` renames "recipe" to "recipe2", and "recipe" keeps all of the original contents.

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-03-12-26-33-1.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261103122831.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

---

<figure class="md-figure"><img src="./media/5de96d9ca744773ea7ef8c00-1786969997046.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

## /etc

This root directory is one of the most important root directories on your system. The etc folder (short for etcetera) is a commonplace location where system and program files are stored. that are used by Linux.

For example, the sudoers file highlighted in the terminal below contains a list of the users & groups that have permission to run sudo or a set of commands as the root user.

## /var

The "/var" (short for variable data) directory is another main root folder on Linux. It stores data that services and applications write to or read often, like log files (kept in /var/log), and other data not tied to a specific user, such as databases.
## /root

Unlike the **/home** directory, the **/root** folder is actually the home for the "root" system user. There isn't anything more to this folder other than just understanding that this is the home directory for the "root" user.

## /tmp

This is a unique root directory found on a Linux install. Short for "temporary", the **/tmp** directory is temporay and is used to store data that is only needed to be accessed once or twice. Similar to the memory on your computer, once the computer is restarted, the contents of this folder are cleared out.

<figure class="md-figure"><img src="./media/pasted-image-20261103123256.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

---

<figure class="md-figure"><img src="./media/pasted-image-20261103123328.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

These three columns look intimidating at first, but they're key to figuring out important details about a file or folder, including whether you have access to it. Each file or folder has a set of characteristics that determine what actions are allowed on it, and which users or groups are allowed to perform them, such as the following:

1. Read (open the file)
2. Write (make changes to the file)
3. Execute (run the file, such as a script or application)

The `su` command takes a couple of switches that may be of relevance to you. For example, executing a command once you log in or specifying a specific shell to use.

Simply, by providing the `-l`switch to `su`, we start a shell that is much more similar to the actual user logging into the system - we inherit a lot more properties of the new user.

## Lab 
Now that we are user2, output the contents of "important", what is the flag?

<figure class="md-figure"><img src="./media/pasted-image-20261103123607.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

  

---

**Introducing terminal text editors**

There are a few options that you can use, all with a variety of friendliness and utility. This task is going to introduce you to `nano` but also show you an alternative named `VIM` (which TryHackMe has a room dedicated to!)

  

**Nano**

It is easy to get started with Nano! To create or edit a file using nano, we simply use `nano filename` -- replacing "filename" with the name of the file you wish to edit.

<figure class="md-figure"><img src="./media/pasted-image-20261103123945.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Once we press enter to execute the command, `nano` will launch! Where we can just begin to start entering or modifying our text. You can navigate each line using the "up" and "down" arrow keys or start a new line using the "Enter" key on your keyboard.

<figure class="md-figure"><img src="./media/pasted-image-20261103124010.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

## Lab 
Edit "task3" located in "tryhackme"'s home directory using Nano. What is the flag?

<figure class="md-figure"><img src="./media/pasted-image-20261103124308.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/pasted-image-20261103124252.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

---

##  Downloading Files (Wget)

A pretty fundamental feature of computing is the ability to transfer files. For example, you may want to download a program, a script, or even a picture. Thankfully for us, there are multiple ways in which we can retrieve these files.

 We're going to cover the use of `wget` .  This command allows us to download files from the web via HTTP -- as if you were accessing the file in your browser. We simply need to provide the address of the resource that we wish to download. For example, if I wanted to download a file named "myfile.txt" onto my machine, assuming I knew the web address it -- it would look something like this:

`wget https://assets.tryhackme.com/additional/linux-fundamentals/part3/myfile.txt`

**Transferring Files From Your Host - SCP (SSH)**

Secure copy, or SCP, is just that -- a means of securely copying files. Unlike the regular cp command, this command allows you to transfer files between two computers using the SSH protocol to provide both authentication and encryption.

Working on a model of SOURCE and DESTINATION, SCP allows you to:

- Copy files & directories from your current system to a remote system
- Copy files & directories from a remote system to your current system

Provided that we know usernames and passwords for a user on your current system and a user on the remote system. For example, let's copy an example file from our machine to a remote machine, which I have neatly laid out in the table below:

| **Variable**                                                | **Value**       |
| ----------------------------------------------------------- | --------------- |
| The IP address of the remote system                         | 192.168.1.30    |
| User on the remote system                                   | ubuntu          |
| Name of the file on the local system                        | important.txt   |
| Name that we wish to store the file as on the remote system | transferred.txt |
With this information, let's craft our `scp` command (remembering that the format of SCP is just SOURCE and DESTINATION)

`scp important.txt ubuntu@192.168.1.30:/home/ubuntu/transferred.txt`

And now let's reverse this and layout the syntax for using `scp` to copy a file from a remote computer that we're not logged into 

| **Variable**                                         | **Value**     |
| ---------------------------------------------------- | ------------- |
| IP address of the remote system                      | 192.168.1.30  |
| User on the remote system                            | ubuntu        |
| Name of the file on the remote system                | documents.txt |
| Name that we wish to store the file as on our system | notes.txt     |

The command will now look like the following: `scp ubuntu@192.168.1.30:/home/ubuntu/documents.txt notes.txt`

**Serving Files From Your Host - WEB**

Ubuntu machines come pre-packaged with python3. Python helpfully provides a lightweight and easy-to-use module called "HTTPServer". This module turns your computer into a quick and easy web server that you can use to serve your own files, where they can then be downloaded by another computing using commands such as `curl` and `wget`. 

Python3's "HTTPServer" will serve the files in the directory where you run the command, but this can be changed by providing options that can be found within the manual pages. Simply, all we need to do is run `python3 -m  http.server` in the terminal to start the module! In the snippet below, we are serving from a directory called "webserver", which has a single named "file".

<figure class="md-figure"><img src="./media/pasted-image-20261103124551.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Now, let's use `wget` to download the file using the 10.114.143.76 address and the name of the file. Remember, because the python3 server is running port 8000, you will need to specify this within your wget command. For example:

<figure class="md-figure"><img src="./media/pasted-image-20261103124609.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Note, you will need to open a new terminal to use `wget` and leave the one that you have started the Python3 web server in. This is because, once you start the Python3 web server, it will run in that terminal until you cancel it.

Let's take a look in the snippet below as an example:

<figure class="md-figure"><img src="./media/pasted-image-20261103124635.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Now, use Python 3's "HTTPServer" module to start a web server in the home directory of the "tryhackme" user on the deployed instance.

Download the file `http://10.114.143.76:8000/.flag.txt`)onto the TryHackMe AttackBox. Remember, you will need to do this in a new terminal.
What are the contents?

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-03-12-58-19.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" width="593" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-03-12-58-37.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-03-12-59-31.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

---
## Processes 101

**Viewing Processes**

We can use the friendly `ps` command to provide a list of the running processes as our user's session and some additional information such as its status code, the session that is running it, how much usage time of the CPU it is using, and the name of the actual program or command that is being executed:

<figure class="md-figure"><img src="./media/pasted-image-20261103130431.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

Note how in the screenshot above, the second process ps has a PID of 204, and then in the command below it, this is then incremented to 205.

To see the processes run by other users and those that don't run from a session (i.e. system processes), we need to provide **aux** to the `ps` command like so: `ps aux`

<figure class="md-figure"><img src="./media/pasted-image-20261103130528.png" alt="Linux Fundamentals 1 &amp; 2 — screenshot" loading="lazy" decoding="async" /></figure>

**Managing Processes**

You can send signals that terminate processes; there are a variety of types of signals that correlate to exactly how "cleanly" the process is dealt with by the kernel. To kill a command, we can use the appropriately named `kill` command and the associated PID that we wish to kill. i.e., to kill PID 1337, we'd use `kill 1337`.

Below are some of the signals that we can send to a process when it is killed:

- SIGTERM - Kill the process, but allow it to do some cleanup tasks beforehand
- SIGKILL - Kill the process - doesn't do any cleanup after the fact
- SIGSTOP - Stop/suspend a process

 **Getting Processes/Services to Start on Boot**

Some applications can be started on the boot of the system that we own. For example, web servers, database servers or file transfer servers. This software is often critical and is often told to start during the boot-up of the system by administrators.

In this example, we're going to be telling the apache web server to be starting apache manually and then telling the system to launch apache2 on boot.

Enter the use of `systemctl` -- this command allows us to interact with the **systemd** process/daemon. Continuing on with our example, systemctl is an easy to use command that takes the following formatting: `systemctl [option] [service]`

For example, to tell apache to start up, we'll use `systemctl start apache2`. Seems simple enough, right? Same with if we wanted to stop apache, we'd just replace the `[option]` with stop (instead of start like we provided)

We can do five options with `systemctl`:

- Start
- Stop
- Enable
- Disable
- Status
