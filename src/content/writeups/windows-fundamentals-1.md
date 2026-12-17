---
title: "Windows Fundamentals 1"
summary: "Windows desktop basics: NTFS and permissions, the Windows file-system layout, user accounts and profiles, and how User Account Control protects elevated actions."
date: 2026-11-08T10:59:30.203Z
platform: "TryHackMe"
difficulty: "Easy"
category: "Operating Systems"
os: "Windows"
tags: ["Windows", "NTFS", "Permissions", "UAC", "File System"]
status: "solved"
draft: false
chain: []
---

#### Q1. What encryption can you enable on Pro that you can't enable in Home?
-> BitLocker

## The File System

The file system used in modern versions of  Windows  is the **New Technology File System** or simply NTFS
Before NTFS, there was  **FAT16/FAT32** (File Allocation Table) and **HPFS** (High Performance File System). 

You still see FAT partitions in use today. For example, you typically see FAT partitions in USB devices, MicroSD cards, etc.  but traditionally not on personal Windows computers/laptops or Windows servers.

NTFS is known as a journaling file system. In case of a failure, the file system can automatically repair the folders/files on disk using information stored in a log file. This function is not possible with FAT.   

NTFS addresses many of the limitations of the previous file systems; such as: 

- Supports files larger than 4GB
- Set specific permissions on folders and files
- Folder and file compression
- Encryption ( [Encryption File System](https://docs.microsoft.com/en-us/windows/win32/fileio/file-encryption) or **EFS** )

<figure class="md-figure"><img src="./media/win-file-system.gif" alt="Windows Fundamentals 1 — animation" loading="lazy" decoding="async" /></figure>

On NTFS volumes, you can set permissions that grant or deny access to files and folders.

The permissions are:

- **Full control**
- **Modify**
- **Read & Execute**
- **List folder contents**
- **Read**
- **Write**

<figure class="md-figure"><img src="./media/ntfs-permissions1.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

How can you view the permissions for a file or folder?

- Right-click the file or folder you want to check for permissions.
- From the context menu, select `Properties` .
- Within Properties, click on the `Security` tab.
- In the `Group or user names` list, select the user, computer, or group whose permissions you want to view.

In the below image, you can see the permissions for the `Users` group for the Windows folder.

<figure class="md-figure"><img src="./media/windows-folder-permissions.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

### The Windows/System32 Folders
This is where environment variables, more specifically system environment variables, come into play.  Even though not discussed yet, the system  environment variable for the Windows directory is `%windir%` .

Per [Microsoft](https://docs.microsoft.com/en-us/powershell/module/microsoft.powershell.core/about/about_environment_variables?view=powershell-7.1) ," _Environment variables store information about the operating system environment. This information includes details such as the operating system path, the number of processors used by the operating system, and the location of temporary folders_".

There are many folders within the 'Windows' folder. See below.

<figure class="md-figure"><img src="./media/windows-system32.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

The System32 folder holds the important files that are critical for the operating system.

You should proceed with extreme caution when interacting with this folder. Accidentally deleting any files or folders within System32 can render the Windows OS inoperational.

### User Accounts, Profiles, and Permissions

User accounts can be one of two types on a typical local Windows system: **Administrator** & **Standard User**. 

The user account type will determine what actions the user can perform on that specific Windows system. 

- An Administrator can make changes to the system: add users, delete users, modify groups, modify settings on the system, etc. 
- A Standard User can only make changes to folders/files attributed to the user & can't perform system-level changes, such as install programs.

You are currently logged in as an Administrator. There are several ways to determine which user accounts exist on the system. 

One way is to click the `Start Menu` and type `Other User`. A shortcut to `System Settings > Other users` should appear.

<figure class="md-figure"><img src="./media/win-other-user1-1.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

If you click on it, a Settings window should now appear. See below.

<figure class="md-figure"><img src="./media/win-other-user.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

Since you're the Administrator, you see an option to **Add someone else to this PC**.

**Note**: A Standard User will not see this option.  

Click on the local user account. More options should appear: **Change account type** and **Remove**.

<figure class="md-figure"><img src="./media/win-other-user2.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

Since you're the Administrator, you see an option to **Add someone else to this PC**.

**Note**: A Standard User will not see this option.  

Click on the local user account. More options should appear: **Change account type** and **Remove**.

<figure class="md-figure"><img src="./media/win-other-user3.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

When a user account is created, a profile is created for the user. The location for each user profile folder will fall under is C:\Users.

For example, the user profile folder for the user account Max will be C:\Users\Max.
Each user profile will have the same folders; a few of them are:
- Desktop
- Documents
- Downloads
- Music
- Pictures

Another way to access this information, and then some, is using **Local User and Group Management**. 

Right-click on the Start Menu and click **Run**. Type `lusrmgr.msc`. See below

<figure class="md-figure"><img src="./media/win-lusrmgr-1.gif" alt="Windows Fundamentals 1 — animation" loading="lazy" decoding="async" /></figure>

### Lab
##### Answer the questions below

- What is the name of the other user account?

-> `Start Menu` and type `Other User`

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-08-12-27-19.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

- What groups is this user a member of?

->Type `lusrmgr.msc`

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-08-12-33-50.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-08-12-34-12.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

- What built-in account is for guest access to the computer?
- What is the account description?

<figure class="md-figure"><img src="./media/screenshot-from-2026-11-08-12-33-50-edited-1.png" alt="Windows Fundamentals 1 — screenshot" loading="lazy" decoding="async" /></figure>

## User Account Control "UAC"
A user doesn't need to run with high (elevated) privileges on the system to run tasks that don't require such privileges, such as surfing the Internet, working on a Word document, etc. This elevated privilege increases the risk of system compromise because it makes it easier for malware to infect the system. Consequently, since the user account can make changes to the system, the malware would run in the context of the logged-in user.

To protect the local user with such privileges, Microsoft introduced **User Account Control** (UAC). This concept was first introduced with the short-lived [Windows Vista](https://en.wikipedia.org/wiki/Windows_Vista)  and continued with versions of Windows that followed.
**Note** : UAC (by default) doesn't apply for the built-in local administrator account.

How does UAC work? When a user with an account type of administrator logs into a system, the current session doesn't run with elevated permissions. When an operation requiring higher-level privileges needs to execute, the user will be prompted to confirm if they permit the operation to run.
