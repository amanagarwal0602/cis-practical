// Skill data objects - add your content here
// Each skill has: title, steps (array of step objects)
// Each step has: instruction (text/HTML), code (optional), codeLanguage (optional)

const skill1 = {
    title: 'Skill 1 — Create AWS Budget with Cost Alerts',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Create a budget in AWS to monitor spending and receive email alerts when the spending limit is reached.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Open AWS Website</h2>
                <h3>Step 1: Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong> (or any internet browser).</p>
                <p>Click on the address bar at the top.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong> on your keyboard.</p>
                <p>Wait for the AWS homepage to load.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Login to AWS Console</h2>
                <h3>Step 3: Click Sign In</h3>
                <p>Look at the top right corner of the page.</p>
                <p>You will see a button named <strong>Sign In</strong>.</p>
                <p>Click <strong>Sign In</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Open Console Login</h3>
                <p>After clicking Sign In, you will see options.</p>
                <p>Click <strong>Sign in to Console</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Choose Login Type</h3>
                <p>You will see options like <strong>Root user</strong> and <strong>IAM user</strong>.</p>
                <p>Click <strong>Root user</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Enter Email</h3>
                <p>Click inside the email box.</p>
                <p>Type your AWS registered email address.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Enter Password</h3>
                <p>Click inside the password box.</p>
                <p>Type your password.</p>
                <p>Click <strong>Sign in</strong>.</p>
                <p>If OTP verification appears, enter the code.</p>
                <p>✅ You are now logged into AWS.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Confirm AWS Console Home</h2>
                <h3>Step 8: Verify Login</h3>
                <p>After login, you will see:</p>
                <p>✔ search bar at top</p>
                <p>✔ services icons</p>
                <p>✔ account name at top right</p>
                <p>This means you are on the <strong>AWS Console Home</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Open Billing Dashboard</h2>
                <h3>Step 9: Go to Top Right Corner</h3>
                <p>Move your mouse to the top right corner.</p>
                <p>You will see your account name.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Open Billing & Cost Management</h3>
                <p>Click your <strong>account name</strong>.</p>
                <p>A dropdown menu opens.</p>
                <p>Click <strong>Billing and Cost Management</strong>.</p>
                <p>👉 Wait for the billing dashboard to open.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Open Budgets Section</h2>
                <h3>Step 11: Locate Left Menu</h3>
                <p>Look at the left side of the screen.</p>
                <p>You will see a vertical menu.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Click Budgets</h3>
                <p>Scroll down in the left menu if needed.</p>
                <p>Find <strong>Budgets</strong>.</p>
                <p>Click <strong>Budgets</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 13: Start Budget Creation</h3>
                <p>On the budgets page, click <strong>Create budget</strong>.</p>
                <p>Wait for the setup page to open.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Choose Budget Type</h2>
                <h3>Step 14: Select Cost Budget</h3>
                <p>You will see budget types.</p>
                <p>Click <strong>Cost budget</strong>.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Enter Budget Details</h2>
                <h3>Step 15: Fill Budget Information</h3>
                <p>Type the following:</p>
                <ul>
                    <li><strong>Budget name</strong> → <code>Monthly-Cost-Budget</code></li>
                    <li><strong>Period</strong> → <code>Monthly</code></li>
                    <li><strong>Budget amount</strong> → enter a small amount (example: 2 USD)</li>
                    <li><strong>Budget scope</strong> → <code>All AWS Services</code></li>
                </ul>
            `
        },
        {
            instruction: `
                <h3>Step 16: Continue</h3>
                <p>After filling details, click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Add Alert Notification</h2>
                <h3>Step 17: Add Alert Threshold</h3>
                <p>Click <strong>Add alert threshold</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Enter Alert Amount</h3>
                <p>Enter a threshold value.</p>
                <p>This value triggers alert emails.</p>
            `
        },
        {
            instruction: `
                <h3>Step 19: Enter Email Address</h3>
                <p>Select notification type → <strong>Email</strong>.</p>
                <p>Enter your email address carefully.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Continue</h3>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9: Review and Create Budget</h2>
                <h3>Step 21: Review Details</h3>
                <p>Check all entered details.</p>
                <p>Make sure email and budget amount are correct.</p>
            `
        },
        {
            instruction: `
                <h3>Step 22: Create Budget</h3>
                <p>Click <strong>Create budget</strong>.</p>
                <p>Wait a few seconds.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10: Confirm Budget Creation</h2>
                <h3>Step 23: Verify Budget</h3>
                <p>You will return to the budgets dashboard.</p>
                <p>You will see your new budget listed.</p>
                <p>Status will show <strong>Active</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 11: Confirm Email Alerts</h2>
                <h3>Step 24: Alert Function</h3>
                <p>When your AWS usage reaches the threshold:</p>
                <p>✔ AWS will automatically send an email alert.</p>
            `
        },
        {
            instruction: `
                <h2>RESULT</h2>
                <p><strong>AWS budget successfully created and email alerts enabled.</strong></p>
            `
        }
    ]
};

const skill2 = {
    title: 'Skill 2 — Create an IAM User and Attach a Custom Policy',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Create a new IAM user so another person can log in to AWS, and attach a custom policy to control what that user is allowed to access.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Open AWS Website</h2>
                <h3>Step 1: Turn on Laptop & Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong> (recommended).</p>
                <p>Wait until the browser opens.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Click the address bar at the top.</p>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>Wait for the AWS homepage to load.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Login to AWS Console</h2>
                <h3>Step 3: Click Sign In</h3>
                <p>Look at the top right corner of the AWS homepage.</p>
                <p>Click <strong>Sign In</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Open Console Login</h3>
                <p>After clicking Sign In, you will see options.</p>
                <p>Click <strong>Sign in to Console</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Choose Login Type</h3>
                <p>Select <strong>Root user</strong>.</p>
                <p>Click inside the email box.</p>
                <p>Enter your AWS registered email.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Enter Password</h3>
                <p>Enter your password.</p>
                <p>Click <strong>Sign in</strong>.</p>
                <p>If verification code (OTP) appears → enter it.</p>
                <p>✅ You are now logged into AWS.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Confirm AWS Console Home</h2>
                <h3>Step 7: Verify Console Screen</h3>
                <p>After login you will see:</p>
                <p>✔ search bar at top</p>
                <p>✔ many AWS services</p>
                <p>✔ account name at top right</p>
                <p>This confirms you are inside <strong>AWS Console</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Open IAM Service</h2>
                <p>IAM controls who can access AWS and what they can do.</p>
                <h3>Step 8: Use Search Bar</h3>
                <p>Move your mouse to the top search bar.</p>
                <p>Click inside the search bar.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Search IAM</h3>
                <p>Type:</p>
            `,
            code: 'IAM',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>In results, click:</p>
                <p><strong>IAM (Identity and Access Management)</strong></p>
                <p>👉 IAM dashboard opens.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Create IAM User</h2>
                <p>IAM user allows another person to login without using root account.</p>
                <h3>Step 10: Open Users Section</h3>
                <p>Look at the left side panel.</p>
                <p>Click <strong>Users</strong>.</p>
                <p>You will see a list (may be empty).</p>
            `
        },
        {
            instruction: `
                <h3>Step 11: Create New User</h3>
                <p>Click the blue button <strong>Create user</strong>.</p>
                <p>A new page opens.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Enter Username</h3>
                <p>Click inside the <strong>User name</strong> box.</p>
                <p>Type:</p>
            `,
            code: 'student1',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 13: Enable Console Access</h3>
                <p>Below username, find access options.</p>
                <p>Check:</p>
                <p>✔ <strong>Provide user access to AWS Management Console</strong></p>
                <p>👉 This allows login via website.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Set Password</h3>
                <p>Select <strong>Custom password</strong>.</p>
                <p>Enter a password (example: <code>Student@123</code>).</p>
                <p>If you see:</p>
                <p>✔ "User must create new password at next sign-in"</p>
                <p>👉 <strong>UNCHECK</strong> it.</p>
                <p>This avoids password reset during login.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Continue</h3>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Assign Permissions</h2>
                <p>Permissions control what this user can access.</p>
                <h3>Step 16: Choose Permission Method</h3>
                <p>Select:</p>
                <p>✔ <strong>Attach policies directly</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 17: Search Policy</h3>
                <p>In search box type:</p>
            `,
            code: 'AmazonS3FullAccess',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Wait for result to appear.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Select Policy</h3>
                <p>Check the box next to <strong>AmazonS3FullAccess</strong>.</p>
                <p>👉 This gives access to S3 storage.</p>
            `
        },
        {
            instruction: `
                <h3>Step 19: Continue</h3>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Review & Create User</h2>
                <h3>Step 20: Review Information</h3>
                <p>You will see a summary.</p>
                <p>Check:</p>
                <p>✔ username correct</p>
                <p>✔ console access enabled</p>
                <p>✔ policy attached</p>
            `
        },
        {
            instruction: `
                <h3>Step 21: Create User</h3>
                <p>Click <strong>Create user</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Save Login Details (VERY IMPORTANT)</h2>
                <p>A success page appears.</p>
                <h3>Step 22: Download Login File</h3>
                <p>Click <strong>Download .csv file</strong>.</p>
                <p>Save it in a safe location.</p>
                <p>This file contains:</p>
                <ul>
                    <li>login URL</li>
                    <li>username</li>
                    <li>password</li>
                </ul>
            `
        },
        {
            instruction: `
                <h3>Step 23: Return to Users List</h3>
                <p>Click <strong>Return to users list</strong>.</p>
                <p>✅ IAM user created successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9: Create Custom IAM Policy</h2>
                <p>Now we create a policy that allows viewing EC2 information.</p>
                <h3>Step 24: Open Policies</h3>
                <p>In left menu click <strong>Policies</strong>.</p>
                <p>Click <strong>Create policy</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 25: Switch to JSON Editor</h3>
                <p>Click the <strong>JSON</strong> tab.</p>
                <p>Select all text.</p>
                <p>Press <strong>Delete</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 26: Paste Policy Code</h3>
            `,
            code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": [
        "ec2:DescribeInstances",
        "ec2:DescribeVolumes",
        "ec2:DescribeSecurityGroups"
      ],
      "Resource": "*"
    }
  ]
}`,
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 27: Continue</h3>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 28: Name Policy</h3>
                <p><strong>Policy name:</strong></p>
            `,
            code: 'EC2ReadOnlyCustomPolicy',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create policy</strong>.</p>
                <p>✅ Custom policy created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10: Attach Policy to User</h2>
                <h3>Step 29: Open Users</h3>
                <p>Click <strong>Users</strong> (left panel).</p>
                <p>Click <strong>student1</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 30: Add Permissions</h3>
                <p>Click <strong>Add permissions</strong>.</p>
                <p>Select:</p>
                <p>✔ <strong>Attach policies directly</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 31: Search Custom Policy</h3>
                <p>In search box type:</p>
            `,
            code: 'EC2ReadOnlyCustomPolicy',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Check the box.</p>
            `
        },
        {
            instruction: `
                <h3>Step 32: Attach Policy</h3>
                <p>Click <strong>Add permissions</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ IAM user created</p>
                <p>✔ User can login using separate credentials</p>
                <p>✔ S3 access granted</p>
                <p>✔ EC2 read-only access granted</p>
                <p>✔ Root account remains secure</p>
            `
        },
        {
            instruction: `
                <h3>IMPORTANT BEGINNER NOTES</h3>
                <p>✔ Never share root account login.</p>
                <p>✔ Always create IAM users for access.</p>
                <p>✔ Policies control permissions.</p>
                <p>✔ Least permission = better security.</p>
            `
        }
    ]
};

const skill3 = {
    title: 'Skill 3 — Create a Custom VPC with Public Subnets and Launch EC2 Instances',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Create your own Virtual Private Cloud (VPC), create public subnets, enable internet access, and launch EC2 servers inside the network.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Login to AWS Console</h2>
                <h3>Step 1: Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong>.</p>
                <p>Wait for the browser to load.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Click the address bar.</p>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 3: Sign in to AWS</h3>
                <p>Click <strong>Sign In</strong> (top right).</p>
                <p>Click <strong>Sign in to Console</strong>.</p>
                <p>Select <strong>Root user</strong>.</p>
                <p>Enter email → click <strong>Next</strong>.</p>
                <p>Enter password → click <strong>Sign in</strong>.</p>
                <p>Enter OTP if asked.</p>
                <p>✅ AWS Console Home appears.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Open VPC Service</h2>
                <h3>Step 4: Use Search Bar</h3>
                <p>At the top, click inside the search bar.</p>
                <p>Type:</p>
            `,
            code: 'VPC',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>VPC</strong> from the results.</p>
                <p>✅ VPC dashboard opens.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Create Custom VPC</h2>
                <p>A VPC is your private network in AWS.</p>
                <h3>Step 5: Open Your VPCs</h3>
                <p>Look at the left panel.</p>
                <p>Click <strong>Your VPCs</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Create VPC</h3>
                <p>Click <strong>Create VPC</strong>.</p>
                <p>Choose <strong>VPC only</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Enter VPC Details</h3>
                <p>Fill:</p>
                <ul>
                    <li><strong>Name tag</strong> → <code>MyVPC</code></li>
                    <li><strong>IPv4 CIDR block</strong> → <code>10.0.0.0/16</code></li>
                </ul>
                <p>👉 This allows multiple subnets.</p>
            `
        },
        {
            instruction: `
                <h3>Step 8: Create</h3>
                <p>Click <strong>Create VPC</strong>.</p>
                <p>✅ VPC created successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Create Public Subnets</h2>
                <p>Subnets divide the network into sections.</p>
                <h3>Step 9: Open Subnets</h3>
                <p>In the left menu click <strong>Subnets</strong>.</p>
                <p>Click <strong>Create subnet</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Create First Subnet</h3>
                <p>Fill:</p>
                <ul>
                    <li><strong>VPC</strong> → select <code>MyVPC</code></li>
                    <li><strong>Subnet name</strong> → <code>public-subnet-1</code></li>
                    <li><strong>Availability Zone</strong> → choose any</li>
                    <li><strong>IPv4 CIDR</strong> → <code>10.0.1.0/24</code></li>
                </ul>
                <p>Click <strong>Add new subnet</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 11: Create Second Subnet</h3>
                <p>Fill:</p>
                <ul>
                    <li><strong>Subnet name</strong> → <code>public-subnet-2</code></li>
                    <li><strong>Availability Zone</strong> → choose a different zone</li>
                    <li><strong>IPv4 CIDR</strong> → <code>10.0.2.0/24</code></li>
                </ul>
                <p>Click <strong>Create subnet</strong>.</p>
                <p>✅ Two subnets created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Create Internet Gateway</h2>
                <p>This allows internet access.</p>
                <h3>Step 12: Open Internet Gateways</h3>
                <p>Click <strong>Internet Gateways</strong> (left menu).</p>
            `
        },
        {
            instruction: `
                <h3>Step 13: Create Gateway</h3>
                <p>Click <strong>Create internet gateway</strong>.</p>
                <p><strong>Name</strong> → <code>MyIGW</code></p>
                <p>Click <strong>Create</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Attach to VPC</h3>
                <p>Select the gateway.</p>
                <p>Click <strong>Attach to VPC</strong>.</p>
                <p>Choose <strong>MyVPC</strong>.</p>
                <p>Click <strong>Attach</strong>.</p>
                <p>✅ Internet access enabled.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Create Route Table</h2>
                <p>This allows traffic to reach the internet.</p>
                <h3>Step 15: Open Route Tables</h3>
                <p>Click <strong>Route Tables</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 16: Create Route Table</h3>
                <p>Click <strong>Create route table</strong>.</p>
                <p><strong>Name</strong> → <code>Public-Route-Table</code></p>
                <p><strong>VPC</strong> → <code>MyVPC</code></p>
                <p>Click <strong>Create</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 17: Add Internet Route</h3>
                <p>Select the route table.</p>
                <p>Click <strong>Routes</strong> tab.</p>
                <p>Click <strong>Edit routes</strong>.</p>
                <p>Click <strong>Add route</strong>.</p>
                <p>Enter:</p>
                <ul>
                    <li><strong>Destination</strong> → <code>0.0.0.0/0</code></li>
                    <li><strong>Target</strong> → Internet Gateway → <code>MyIGW</code></li>
                </ul>
                <p>Click <strong>Save changes</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Associate Subnets</h3>
                <p>Click <strong>Subnet associations</strong> tab.</p>
                <p>Click <strong>Edit associations</strong>.</p>
                <p>Select:</p>
                <p>✔ <code>public-subnet-1</code></p>
                <p>✔ <code>public-subnet-2</code></p>
                <p>Click <strong>Save</strong>.</p>
                <p>✅ Subnets are now public.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Launch EC2 Instances</h2>
                <h3>Step 19: Open EC2</h3>
                <p>Use top search bar.</p>
                <p>Type <strong>EC2</strong>.</p>
                <p>Click <strong>EC2</strong>.</p>
                <p>Click <strong>Instances</strong> → <strong>Launch instances</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Configure First Instance</h3>
                <ul>
                    <li><strong>Name</strong> → <code>Server1</code></li>
                    <li><strong>AMI</strong> → <code>Amazon Linux</code></li>
                    <li><strong>Instance type</strong> → <code>t2.micro</code></li>
                </ul>
            `
        },
        {
            instruction: `
                <h3>Step 21: Create Key Pair</h3>
                <p>Click <strong>Create new key pair</strong>.</p>
                <p><strong>Name</strong> → <code>mykey</code></p>
                <p>Click <strong>Create key pair</strong>.</p>
                <p>Save downloaded file.</p>
            `
        },
        {
            instruction: `
                <h3>Step 22: Configure Network</h3>
                <p>Click <strong>Edit</strong> in network settings.</p>
                <p>Select:</p>
                <ul>
                    <li><strong>VPC</strong> → <code>MyVPC</code></li>
                    <li><strong>Subnet</strong> → <code>public-subnet-1</code></li>
                    <li><strong>Auto assign public IP</strong> → <code>Enable</code></li>
                </ul>
                <p>Security group:</p>
                <p>✔ Allow SSH</p>
                <p>✔ Allow HTTP (optional)</p>
            `
        },
        {
            instruction: `
                <h3>Step 23: Launch Instance</h3>
                <p>Click <strong>Launch instance</strong>.</p>
                <p>Then click <strong>View all instances</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 24: Launch Second Instance</h3>
                <p>Repeat launch steps:</p>
                <ul>
                    <li><strong>Name</strong> → <code>Server2</code></li>
                    <li><strong>Subnet</strong> → <code>public-subnet-2</code></li>
                </ul>
                <p>Launch instance.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Connect to Instance</h2>
                <h3>Step 25: Select Instance</h3>
                <p>On Instances page, select <strong>Server1</strong>.</p>
                <p>Click <strong>Connect</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 26: Open Terminal</h3>
                <p>Choose <strong>EC2 Instance Connect</strong>.</p>
                <p>Click <strong>Connect</strong>.</p>
                <p>Terminal opens.</p>
            `
        },
        {
            instruction: `
                <h3>Step 27: Test Command</h3>
                <p>Type:</p>
            `,
            code: 'pwd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>You will see the current directory.</p>
            `
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ Custom VPC created</p>
                <p>✔ Public subnets created</p>
                <p>✔ Internet access enabled</p>
                <p>✔ EC2 instances launched</p>
                <p>✔ Successfully connected to server</p>
            `
        },
        {
            instruction: `
                <h3>IMPORTANT NOTES</h3>
                <p>✔ VPC isolates your network.</p>
                <p>✔ Subnets organize resources.</p>
                <p>✔ Internet Gateway enables internet.</p>
                <p>✔ Route table controls traffic.</p>
            `
        }
    ]
};

const skill4 = {
    title: 'Skill 4 — Launch an EC2 Instance and Connect to It',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Create a cloud server (EC2 instance), connect to it using the browser terminal, and verify it is working.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Open AWS Website</h2>
                <h3>Step 1: Turn on Laptop & Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong>.</p>
                <p>Wait for the browser to load.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Click the address bar.</p>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>Wait for the AWS homepage to load.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Login to AWS Console</h2>
                <h3>Step 3: Click Sign In</h3>
                <p>Look at the top right corner.</p>
                <p>Click <strong>Sign In</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Open Console Login</h3>
                <p>Click <strong>Sign in to Console</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Login as Root User</h3>
                <p>Select <strong>Root user</strong>.</p>
                <p>Enter your email.</p>
                <p>Click <strong>Next</strong>.</p>
                <p>Enter password.</p>
                <p>Click <strong>Sign in</strong>.</p>
                <p>Enter OTP if asked.</p>
                <p>✅ AWS Console Home appears.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Open EC2 Service</h2>
                <p>EC2 allows you to create virtual servers.</p>
                <h3>Step 6: Use Search Bar</h3>
                <p>Move mouse to the top search bar.</p>
                <p>Click inside the bar.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Search EC2</h3>
                <p>Type:</p>
            `,
            code: 'EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>EC2</strong> (orange cube icon).</p>
                <p>✅ EC2 Dashboard opens.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Launch New EC2 Instance</h2>
                <h3>Step 8: Open Instances Page</h3>
                <p>Look at the left menu.</p>
                <p>Click <strong>Instances</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Start Launch Wizard</h3>
                <p>Click <strong>Launch instances</strong> button.</p>
                <p>You are now on the <strong>Launch an instance</strong> page.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Configure Instance</h2>
                <h3>Step 10: Enter Instance Name</h3>
                <p>At the top:</p>
                <p>Find <strong>Name and tags</strong></p>
                <p>Type:</p>
            `,
            code: 'MyServer',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 11: Choose Operating System (AMI)</h3>
                <p>Scroll slightly down to:</p>
                <p><strong>Application and OS Images (AMI)</strong></p>
                <p>Under Quick Start:</p>
                <p>✔ Click <strong>Amazon Linux</strong></p>
                <p>It will highlight when selected.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Choose Instance Type</h3>
                <p>Scroll down to <strong>Instance type</strong>.</p>
                <p>Select:</p>
                <p>✔ <code>t2.micro</code></p>
                <p>⚠ This is free tier eligible.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Create Key Pair (VERY IMPORTANT)</h2>
                <p>Key pair is required to access the server securely.</p>
                <h3>Step 13: Create Key Pair</h3>
                <p>Scroll to <strong>Key pair (login)</strong>.</p>
                <p>Click <strong>Create new key pair</strong>.</p>
                <p>A popup appears.</p>
                <p>Fill:</p>
                <ul>
                    <li><strong>Key pair name</strong> → <code>mykey</code></li>
                    <li><strong>Key pair type</strong> → <code>RSA</code></li>
                    <li><strong>Private key format</strong> → <code>.pem</code></li>
                </ul>
                <p>Click <strong>Create key pair</strong>.</p>
                <p>📥 File downloads automatically.</p>
                <p>⚠ Save this file safely.</p>
                <p>⚠ Do NOT delete it.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Configure Network Settings</h2>
                <h3>Step 14: Edit Network Settings</h3>
                <p>Scroll to <strong>Network settings</strong>.</p>
                <p>Click <strong>Edit</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Enable Public IP</h3>
                <p>Find:</p>
                <p><strong>Auto-assign public IP</strong></p>
                <p>Select:</p>
                <p>✔ <strong>Enable</strong></p>
                <p>This allows internet access.</p>
            `
        },
        {
            instruction: `
                <h3>Step 16: Configure Security Group</h3>
                <p>Under firewall settings:</p>
                <p>✔ Allow SSH traffic from Anywhere</p>
                <p>✔ Allow HTTP traffic from internet (optional)</p>
                <p>SSH allows connection to server.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Launch Instance</h2>
                <h3>Step 17: Launch Server</h3>
                <p>Scroll to bottom right.</p>
                <p>Click:</p>
                <p><strong>Launch instance</strong></p>
                <p>⏳ Wait a few seconds.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: View Instance</h3>
                <p>You will see:</p>
                <p><strong>Instance launched successfully</strong></p>
                <p>Click:</p>
                <p><strong>View all instances</strong></p>
            `
        },
        {
            instruction: `
                <h2>PART 9: Connect to EC2 Instance</h2>
                <h3>Step 19: Select Instance</h3>
                <p>You will see a list.</p>
                <p>Find:</p>
                <p><strong>MyServer</strong></p>
                <p>Click the small checkbox next to it.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Click Connect</h3>
                <p>Look at top right.</p>
                <p>Click:</p>
                <p><strong>Connect</strong></p>
                <p>A popup window opens.</p>
            `
        },
        {
            instruction: `
                <h3>Step 21: Choose Connection Method</h3>
                <p>Select tab:</p>
                <p>✔ <strong>EC2 Instance Connect</strong></p>
                <p>Click:</p>
                <p><strong>Connect</strong></p>
            `
        },
        {
            instruction: `
                <h2>PART 10: Terminal Opens</h2>
                <p>A black terminal window appears.</p>
                <p>You will see something like:</p>
            `,
            code: 'ec2-user@ip-xxx-xxx-xxx:~$',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>This means you are inside the server.</p>
            `
        },
        {
            instruction: `
                <h2>PART 11: Test the Server</h2>
                <h3>Step 22: Run Command</h3>
                <p>Type:</p>
            `,
            code: 'pwd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>You will see a directory path.</p>
                <p>This confirms the server is working.</p>
            `
        },
        {
            instruction: `
                <h2>PART 12: Exit Terminal</h2>
                <p>Close the browser terminal tab.</p>
                <p>Return to instances page.</p>
            `
        },
        {
            instruction: `
                <h2>PART 13: Stop Instance (IMPORTANT TO AVOID CHARGES)</h2>
                <h3>Step 23: Stop Server</h3>
                <p>Select the instance.</p>
                <p>Click <strong>Instance state</strong>.</p>
                <p>Click <strong>Stop instance</strong>.</p>
                <p>Confirm.</p>
                <p>Wait until state shows <strong>Stopped</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ EC2 instance created</p>
                <p>✔ Connected successfully</p>
                <p>✔ Command executed inside server</p>
                <p>✔ Instance stopped safely</p>
            `
        },
        {
            instruction: `
                <h3>IMPORTANT NOTES</h3>
                <p>✔ EC2 is a virtual server in the cloud.</p>
                <p>✔ Key pair is required for secure access.</p>
                <p>✔ Always stop instance after use.</p>
            `
        }
    ]
};

const skill5 = {
    title: 'Skill 5 — Create a Custom AMI from a Configured EC2 Instance',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Launch an EC2 instance, install software, create a custom AMI, and launch a new instance with the same configuration.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Open AWS Website</h2>
                <h3>Step 1: Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong>.</p>
                <p>Wait for browser to load.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Click the address bar.</p>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Login to AWS Console</h2>
                <h3>Step 3: Sign In</h3>
                <p>Click <strong>Sign In</strong> (top right).</p>
                <p>Click <strong>Sign in to Console</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Login as Root User</h3>
                <p>Select <strong>Root user</strong>.</p>
                <p>Enter email → click <strong>Next</strong>.</p>
                <p>Enter password → click <strong>Sign in</strong>.</p>
                <p>Enter OTP if asked.</p>
                <p>✅ AWS Console opens.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Open EC2 Service</h2>
                <h3>Step 5: Search EC2</h3>
                <p>Click search bar at top.</p>
                <p>Type:</p>
            `,
            code: 'EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>EC2</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Open Instances</h3>
                <p>Click <strong>Instances</strong> in left panel.</p>
                <p>Click <strong>Launch instances</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Launch Instance (VM-1)</h2>
                <h3>Step 7: Name the Instance</h3>
                <p>In <strong>Name</strong> field type:</p>
            `,
            code: 'VM-1',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 8: Select Operating System</h3>
                <p>Under <strong>Application and OS Images</strong>:</p>
                <p>✔ Click <strong>Amazon Linux</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Select Instance Type</h3>
                <p>Choose:</p>
                <p>✔ <code>t2.micro</code></p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Create Key Pair</h2>
                <h3>Step 10: Create Key Pair</h3>
                <p>Scroll to <strong>Key pair (login)</strong>.</p>
                <p>Click <strong>Create new key pair</strong>.</p>
                <p>Fill:</p>
                <ul>
                    <li><strong>Key pair name</strong> → <code>amikey</code></li>
                    <li><strong>Type</strong> → <code>RSA</code></li>
                    <li><strong>Format</strong> → <code>.pem</code></li>
                </ul>
                <p>Click <strong>Create key pair</strong>.</p>
                <p>📥 File downloads automatically.</p>
                <p>⚠ Save it safely.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Configure Network Settings</h2>
                <h3>Step 11: Edit Network</h3>
                <p>Scroll to <strong>Network settings</strong> → click <strong>Edit</strong>.</p>
                <p>Enable:</p>
                <p>✔ Allow HTTP traffic</p>
                <p>✔ Allow HTTPS traffic</p>
                <p>This allows website access.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Launch Instance</h3>
                <p>Click <strong>Launch instance</strong>.</p>
                <p>Then click <strong>View all instances</strong>.</p>
                <p>Wait until status shows <strong>Running</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Connect to VM-1</h2>
                <h3>Step 13: Select Instance</h3>
                <p>Check the box next to <strong>VM-1</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Connect</h3>
                <p>Click <strong>Connect</strong> → select <strong>EC2 Instance Connect</strong> → click <strong>Connect</strong>.</p>
                <p>A black terminal window opens.</p>
                <p>You are now inside the server.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Install Apache Web Server</h2>
                <p>Apache allows hosting a website.</p>
                <h3>Step 15: Install Apache</h3>
                <p>Type:</p>
            `,
            code: 'sudo yum install httpd -y',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong> and wait.</p>
            `
        },
        {
            instruction: `
                <h3>Step 16: Enable Apache</h3>
            `,
            code: 'sudo systemctl enable httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <h3>Step 17: Start Apache</h3>
            `,
            code: 'sudo systemctl start httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <h3>Step 18: Check Apache Status</h3>
            `,
            code: 'sudo systemctl status httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>You should see:</p>
                <p><code>active (running)</code></p>
                <p>Press <strong>q</strong> to exit status screen.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9: Install Java</h2>
                <h3>Step 19: Install Java</h3>
            `,
            code: 'sudo yum install java-devel',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>y</strong> if asked.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Verify Java</h3>
            `,
            code: 'java\njavac',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>If usage information appears → Java installed correctly.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10: Create and Run Java Program</h2>
                <h3>Step 21: Create Java File</h3>
            `,
            code: 'vim Helloworld.java',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>i</strong> to enter insert mode.</p>
                <p>Paste:</p>
            `,
            code: `class HelloWorld {
  public static void main(String args[]) {
    System.out.println("Hello Cloud");
  }
}`,
            codeLanguage: 'java'
        },
        {
            instruction: `
                <p>Press:</p>
                <p><strong>ESC</strong> → type <code>:wq</code> → press <strong>Enter</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 22: Rename File</h3>
            `,
            code: 'mv Helloworld.java HelloWorld.java',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <h3>Step 23: Compile Program</h3>
            `,
            code: 'javac HelloWorld.java',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <h3>Step 24: Run Program</h3>
            `,
            code: 'java HelloWorld',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>You will see:</p>
                <p><code>Hello Cloud</code></p>
            `
        },
        {
            instruction: `
                <h2>PART 11: Stop Instance Before Creating AMI</h2>
                <h3>Step 25: Go Back to Instances Page</h3>
                <p>Close terminal tab → return to EC2 Instances.</p>
            `
        },
        {
            instruction: `
                <h3>Step 26: Stop Instance</h3>
                <p>Select <strong>VM-1</strong> → click <strong>Instance state</strong> → <strong>Stop instance</strong>.</p>
                <p>Wait until status shows <strong>Stopped</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 12: Create Custom AMI</h2>
                <h3>Step 27: Create Image</h3>
                <p>Select <strong>VM-1</strong>.</p>
                <p>Click <strong>Actions</strong>.</p>
                <p>Click <strong>Image and templates</strong> → <strong>Create image</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 28: Name Image</h3>
                <p>Enter:</p>
            `,
            code: 'cis-image',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create image</strong>.</p>
                <p>Wait until AMI becomes available.</p>
            `
        },
        {
            instruction: `
                <h2>PART 13: Launch New Instance from AMI</h2>
                <h3>Step 29: Launch Instance</h3>
                <p>Click <strong>Launch instances</strong>.</p>
                <p>Name:</p>
            `,
            code: 'VM-2',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 30: Select Your AMI</h3>
                <p>Click <strong>Browse more AMIs</strong>.</p>
                <p>Click <strong>My AMIs</strong>.</p>
                <p>Select <strong>cis-image</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 31: Select Key Pair</h3>
                <p>Choose:</p>
                <p><code>amikey</code></p>
            `
        },
        {
            instruction: `
                <h3>Step 32: Enable HTTP & HTTPS</h3>
                <p>Allow both.</p>
                <p>Click <strong>Launch instance</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 14: Connect to VM-2</h2>
                <h3>Step 33:</h3>
                <p>Select <strong>VM-2</strong> → click <strong>Connect</strong> → <strong>Connect</strong>.</p>
                <p>Terminal opens.</p>
            `
        },
        {
            instruction: `
                <h2>PART 15: Verify Software Copied</h2>
                <p>Run:</p>
            `,
            code: 'ls\njava\nsudo systemctl status httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Apache and Java should already be installed.</p>
                <p>This confirms AMI worked.</p>
            `
        },
        {
            instruction: `
                <h2>PART 16: Stop VM-2</h2>
                <p>Select <strong>VM-2</strong> → <strong>Instance state</strong> → <strong>Stop instance</strong></p>
            `
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ Apache installed</p>
                <p>✔ Java installed & program executed</p>
                <p>✔ Custom AMI created</p>
                <p>✔ New instance launched from AMI</p>
                <p>✔ Configuration successfully copied</p>
            `
        },
        {
            instruction: `
                <h3>IMPORTANT NOTES</h3>
                <p>✔ AMI stores complete server configuration.</p>
                <p>✔ Useful for backup & scaling.</p>
                <p>✔ Always stop instances to avoid charges.</p>
            `
        }
    ]
};

const skill6 = {
    title: 'Skill 6 — Enable S3 Versioning and Upload Multiple Versions of a File',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Create an S3 bucket, upload multiple versions of the same file, enable versioning, and view older versions.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Prepare Images on Your Laptop</h2>
                <p>We first create files to upload.</p>
                <h3>Step 1: Download First Image</h3>
                <p>Open your web browser.</p>
                <p>In Google search type:</p>
            `,
            code: 'Virat Kohli',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Images</strong>.</p>
                <p>Right-click any image.</p>
                <p>Click <strong>Copy image</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open Paint Application</h3>
                <p>Press <strong>Windows key</strong>.</p>
                <p>Type:</p>
            `,
            code: 'Paint',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Paint</strong> to open it.</p>
            `
        },
        {
            instruction: `
                <h3>Step 3: Paste Image</h3>
                <p>Press <strong>Ctrl + V</strong> to paste.</p>
                <p>Image appears in Paint.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Resize Image</h3>
                <p>Click <strong>Resize</strong> in toolbar.</p>
                <p>Adjust size if needed.</p>
                <p>Click <strong>OK</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Save Image</h3>
                <p>Click <strong>File</strong> → <strong>Save As</strong> → <strong>JPEG picture</strong>.</p>
                <p>File name:</p>
            `,
            code: 'virat',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Save</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Download Second Image</h3>
                <p>Search Google:</p>
            `,
            code: 'Rohit Sharma',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Open an image.</p>
                <p>Right-click → <strong>Copy image</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Paste & Save Second Image</h3>
                <p>Open Paint again.</p>
                <p>Press <strong>Ctrl + V</strong>.</p>
                <p>Resize if needed.</p>
                <p>Click <strong>File</strong> → <strong>Save As</strong> → <strong>JPEG</strong>.</p>
                <p>Save name:</p>
            `,
            code: 'rohit',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 8: Create Duplicate File with Same Name</h3>
                <p>Now we create a file with the SAME name to test versioning.</p>
                <p>Copy the rohit image.</p>
                <p>Rename the copy to:</p>
            `,
            code: 'virat.jpg',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Now you have:</p>
                <p>✔ virat.jpg (Virat image)</p>
                <p>✔ virat.jpg (Rohit image renamed)</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Login to AWS</h2>
                <h3>Step 9: Open AWS Website</h3>
                <p>Open:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Sign In</strong> → <strong>Sign in to Console</strong></p>
                <p>Login as <strong>Root user</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Open S3 Service</h2>
                <h3>Step 10: Search S3</h3>
                <p>Click search bar.</p>
                <p>Type:</p>
            `,
            code: 'S3',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Amazon S3</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Create S3 Bucket</h2>
                <h3>Step 11: Create Bucket</h3>
                <p>Click <strong>Create bucket</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Enter Bucket Name</h3>
                <p>Bucket name:</p>
            `,
            code: 'cisb1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>⚠ Must be unique.</p>
            `
        },
        {
            instruction: `
                <h3>Step 13: Leave Settings Default</h3>
                <p>Do not change any options.</p>
                <p>Scroll down.</p>
                <p>Click <strong>Create bucket</strong>.</p>
                <p>✅ Bucket created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Upload First Image</h2>
                <h3>Step 14: Open Bucket</h3>
                <p>Click <strong>cisb1</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Upload File</h3>
                <p>Click <strong>Upload</strong> → click <strong>Add files</strong>.</p>
                <p>Select:</p>
                <p><code>virat.jpg</code> (first image)</p>
                <p>Click <strong>Upload</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 16: View Uploaded Image</h3>
                <p>Click the file name → click <strong>Open</strong>.</p>
                <p>Image opens in browser.</p>
                <p>Click <strong>Close</strong> to return.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Replace Image (Second Upload)</h2>
                <h3>Step 17: Upload New Version</h3>
                <p>Click <strong>Upload</strong> → <strong>Add files</strong>.</p>
                <p>Select:</p>
                <p><code>virat.jpg</code> (second image – Rohit)</p>
                <p>Click <strong>Upload</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Verify Replacement</h3>
                <p>Click the file → click <strong>Open</strong>.</p>
                <p>You will now see the new image.</p>
                <p>This means file replaced.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Upload Again to Create Another Replacement</h2>
                <h3>Step 19:</h3>
                <p>Upload <code>virat.jpg</code> again (any version).</p>
                <p>File replaces again.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Enable Versioning</h2>
                <p>Versioning allows storing previous versions.</p>
                <h3>Step 20: Open Properties</h3>
                <p>Go back to bucket page.</p>
                <p>Click <strong>Properties</strong> tab.</p>
            `
        },
        {
            instruction: `
                <h3>Step 21: Enable Versioning</h3>
                <p>Scroll to <strong>Bucket Versioning</strong>.</p>
                <p>Click <strong>Edit</strong>.</p>
                <p>Select:</p>
                <p>✔ <strong>Enable</strong></p>
                <p>Click <strong>Save changes</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9: Upload File After Versioning Enabled</h2>
                <h3>Step 22:</h3>
                <p>Go back to <strong>Objects</strong> tab.</p>
                <p>Click <strong>Upload</strong> → <strong>Add files</strong>.</p>
                <p>Select <code>virat.jpg</code>.</p>
                <p>Click <strong>Upload</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 23: View File</h3>
                <p>Open file → new version visible.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10: View Older Versions</h2>
                <h3>Step 24:</h3>
                <p>Return to objects list.</p>
                <p>Toggle:</p>
                <p>✔ <strong>Show versions</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 25:</h3>
                <p>You will now see:</p>
                <p>multiple versions of <code>virat.jpg</code></p>
            `
        },
        {
            instruction: `
                <h3>Step 26: Open Older Version</h3>
                <p>Click older version → open.</p>
                <p>Older image appears.</p>
            `
        },
        {
            instruction: `
                <h2>PART 11: Delete Latest Version</h2>
                <h3>Step 27:</h3>
                <p>Select latest version checkbox.</p>
                <p>Click <strong>Delete</strong>.</p>
                <p>Type:</p>
            `,
            code: 'permanently delete',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Delete objects</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 28: Open Remaining Version</h3>
                <p>Open remaining file.</p>
                <p>Older version is restored.</p>
            `
        },
        {
            instruction: `
                <h2>PART 12: Upload Text File Version</h2>
                <h3>Step 29: Create Text File</h3>
                <p>Open Notepad.</p>
                <p>Type:</p>
            `,
            code: 'This is my text',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Save as:</p>
            `,
            code: 'CIS-Text.txt',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 30: Create Second Version</h3>
                <p>Create another text file with same name but different text.</p>
            `
        },
        {
            instruction: `
                <h3>Step 31: Upload First File</h3>
                <p>Upload <code>CIS-Text.txt</code>.</p>
                <p>Open to verify.</p>
            `
        },
        {
            instruction: `
                <h3>Step 32: Upload Second File</h3>
                <p>Upload second version.</p>
                <p>Open to see updated content.</p>
            `
        },
        {
            instruction: `
                <h3>Step 33: Show Versions</h3>
                <p>Enable <strong>Show versions</strong> to see both versions.</p>
            `
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ S3 bucket created</p>
                <p>✔ file replaced multiple times</p>
                <p>✔ versioning enabled</p>
                <p>✔ older versions visible</p>
                <p>✔ deleted version restored</p>
                <p>✔ version control verified</p>
            `
        },
        {
            instruction: `
                <h3>IMPORTANT NOTES</h3>
                <p>✔ Versioning protects data from accidental deletion.</p>
                <p>✔ Older versions remain stored.</p>
                <p>✔ Useful for backup & recovery.</p>
            `
        }
    ]
};

const skill7 = {
    title: 'Skill 7 — Automatically Copy Files Between S3 Buckets Using Lambda',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>When a file is uploaded to one S3 bucket, a Lambda function automatically copies it to another bucket.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Login to AWS Console</h2>
                <h3>Step 1: Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Click address bar.</p>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 3: Sign in</h3>
                <p>Click <strong>Sign In</strong> (top right).</p>
                <p>Click <strong>Sign in to Console</strong>.</p>
                <p>Select <strong>Root user</strong>.</p>
                <p>Enter email → <strong>Next</strong>.</p>
                <p>Enter password → <strong>Sign in</strong>.</p>
                <p>Enter OTP if asked.</p>
                <p>✅ AWS Console Home appears.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Create Source and Destination Buckets</h2>
                <p>We need two buckets:</p>
                <p>• one to upload files</p>
                <p>• one to receive copied files</p>
                <h3>Create Source Bucket</h3>
                <h3>Step 4: Open S3 Service</h3>
                <p>Click search bar.</p>
                <p>Type:</p>
            `,
            code: 'S3',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Amazon S3</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Create Bucket</h3>
                <p>Click <strong>Create bucket</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Enter Bucket Name</h3>
                <p>Bucket name:</p>
            `,
            code: 'source-bucket-rbingu',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>⚠ name must be globally unique.</p>
                <p>Scroll down → click <strong>Create bucket</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Create Destination Bucket</h3>
                <h3>Step 7:</h3>
                <p>Click <strong>Create bucket</strong> again.</p>
                <p>Bucket name:</p>
            `,
            code: 'destination-bucket-rbingu',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create bucket</strong>.</p>
                <p>✅ Two buckets created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Create IAM Role for Lambda</h2>
                <p>Lambda needs permission to read & write S3.</p>
                <h3>Step 8: Open IAM</h3>
                <p>Search <strong>IAM</strong> in top search bar.</p>
                <p>Click <strong>IAM</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Create Role</h3>
                <p>Click <strong>Roles</strong> (left menu).</p>
                <p>Click <strong>Create role</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Select Trusted Entity</h3>
                <p>Choose:</p>
                <p>✔ <strong>AWS service</strong></p>
                <p>Use case:</p>
                <p>✔ <strong>Lambda</strong></p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 11: Attach Permissions</h3>
                <p>Search and select:</p>
                <p>✔ <code>AWSLambdaBasicExecutionRole</code></p>
                <p>✔ <code>AmazonS3ReadOnlyAccess</code></p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Name Role</h3>
                <p>Role name:</p>
            `,
            code: 'LambdaS3Role',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create role</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Add Inline Policy for Copy Permission</h2>
                <h3>Step 13: Open Role</h3>
                <p>Click <strong>LambdaS3Role</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Add Inline Policy</h3>
                <p>Click <strong>Add permissions</strong>.</p>
                <p>Click <strong>Create inline policy</strong>.</p>
                <p>Click <strong>JSON</strong> tab.</p>
                <p>Delete existing text.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Paste Policy</h3>
            `,
            code: `{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Effect": "Allow",
      "Action": ["s3:GetObject"],
      "Resource": "arn:aws:s3:::source-bucket-rbingu/*"
    },
    {
      "Effect": "Allow",
      "Action": ["s3:PutObject"],
      "Resource": "arn:aws:s3:::destination-bucket-rbingu/*"
    }
  ]
}`,
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 16: Save Policy</h3>
                <p>Click <strong>Next</strong> → Name:</p>
            `,
            code: 'S3CopyPolicy',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create policy</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Create Lambda Function</h2>
                <h3>Step 17: Open Lambda</h3>
                <p>Search <strong>Lambda</strong>.</p>
                <p>Click <strong>Lambda</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Create Function</h3>
                <p>Click <strong>Create function</strong>.</p>
                <p>Choose <strong>Author from scratch</strong>.</p>
                <p>Fill:</p>
                <ul>
                    <li><strong>Function name</strong> → <code>S3UploadLogger</code></li>
                    <li><strong>Runtime</strong> → <code>Python 3.x</code></li>
                    <li><strong>Execution role</strong> → <code>Use existing role</code></li>
                    <li><strong>Role</strong> → <code>LambdaS3Role</code></li>
                </ul>
                <p>Click <strong>Create function</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Add Lambda Code</h2>
                <h3>Step 19: Scroll to Code Section</h3>
                <p>Delete existing code.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Paste Code</h3>
            `,
            code: `import boto3
import urllib.parse

s3 = boto3.client('s3')

def lambda_handler(event, context):
    print("EVENT RECEIVED:", event)

    source_bucket = event['Records'][0]['s3']['bucket']['name']
    object_key = urllib.parse.unquote_plus(
        event['Records'][0]['s3']['object']['key']
    )

    destination_bucket = 'destination-bucket-rbingu'

    copy_source = {
        'Bucket': source_bucket,
        'Key': object_key
    }

    s3.copy_object(
        CopySource=copy_source,
        Bucket=destination_bucket,
        Key=object_key
    )

    print("File copied successfully")

    return "Success"`,
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 21: Deploy Code</h3>
                <p>Click <strong>Deploy</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Add S3 Trigger</h2>
                <h3>Step 22: Add Trigger</h3>
                <p>Scroll to <strong>Function overview</strong>.</p>
                <p>Click <strong>Add trigger</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 23: Configure Trigger</h3>
                <p>Select:</p>
                <ul>
                    <li><strong>Trigger type</strong> → <code>S3</code></li>
                    <li><strong>Bucket</strong> → <code>source-bucket-rbingu</code></li>
                    <li><strong>Event type</strong> → <code>PUT (Object Created)</code></li>
                    <li>Check → <strong>Enable trigger</strong></li>
                </ul>
                <p>Click <strong>Add</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Test the Automation</h2>
                <h3>Step 24: Upload File to Source Bucket</h3>
                <p>Open <strong>S3</strong>.</p>
                <p>Open <strong>source-bucket-rbingu</strong>.</p>
                <p>Click <strong>Upload</strong> → <strong>Add files</strong>.</p>
                <p>Select any file.</p>
                <p>Click <strong>Upload</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9: Verify File Copied Automatically</h2>
                <h3>Step 25:</h3>
                <p>Open <strong>destination-bucket-rbingu</strong>.</p>
                <p>You will see the same file.</p>
                <p>✅ Lambda copied it automatically.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10: Verify Logs (Optional)</h2>
                <h3>Step 26: Open CloudWatch Logs</h3>
                <p>Open Lambda function.</p>
                <p>Click <strong>Monitor</strong> tab.</p>
                <p>Click <strong>View logs in CloudWatch</strong>.</p>
                <p>You will see execution logs.</p>
            `
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ S3 trigger created</p>
                <p>✔ Lambda executed automatically</p>
                <p>✔ File copied to second bucket</p>
                <p>✔ Logs recorded in CloudWatch</p>
            `
        },
        {
            instruction: `
                <h3>IMPORTANT NOTES</h3>
                <p>✔ Lambda runs automatically.</p>
                <p>✔ No manual execution required.</p>
                <p>✔ Useful for automation & workflows.</p>
            `
        }
    ]
};

const skill8 = {
    title: 'Skill 8 — Build a Serverless Student API using DynamoDB, Lambda & API Gateway',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Create a DynamoDB table, build a Lambda function to store and retrieve student data, create an API using API Gateway, and test it using Postman.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Login to AWS Console</h2>
                <h3>Step 1: Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Click address bar.</p>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 3: Sign in</h3>
                <p>Click <strong>Sign In</strong> (top right).</p>
                <p>Click <strong>Sign in to Console</strong>.</p>
                <p>Select <strong>Root user</strong>.</p>
                <p>Enter email → <strong>Next</strong>.</p>
                <p>Enter password → <strong>Sign in</strong>.</p>
                <p>Enter OTP if asked.</p>
                <p>✅ AWS Console opens.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Create DynamoDB Table</h2>
                <p>DynamoDB will store student records.</p>
                <h3>Step 4: Open DynamoDB</h3>
                <p>Click search bar.</p>
                <p>Type:</p>
            `,
            code: 'DynamoDB',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>DynamoDB</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Create Table</h3>
                <p>Click <strong>Create table</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Enter Table Details</h3>
                <p>Fill:</p>
                <ul>
                    <li><strong>Table name</strong> → <code>StudentTable</code></li>
                    <li><strong>Partition key</strong> → <code>id</code></li>
                    <li><strong>Key type</strong> → <code>String</code></li>
                </ul>
            `
        },
        {
            instruction: `
                <h3>Step 7: Capacity Mode</h3>
                <p>Select:</p>
                <p>✔ <strong>On-demand</strong></p>
                <p>(This avoids capacity configuration.)</p>
            `
        },
        {
            instruction: `
                <h3>Step 8: Create Table</h3>
                <p>Scroll down → click <strong>Create table</strong>.</p>
                <p>Wait until table status becomes <strong>Active</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Create IAM Role for Lambda</h2>
                <p>Lambda needs permission to access DynamoDB and logs.</p>
                <h3>Step 9: Open IAM</h3>
                <p>Search <strong>IAM</strong> → click <strong>IAM</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Create Role</h3>
                <p>Click <strong>Roles</strong>.</p>
                <p>Click <strong>Create role</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 11: Trusted Entity</h3>
                <p>Select:</p>
                <p>✔ <strong>AWS Service</strong></p>
                <p>✔ <strong>Lambda</strong></p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Attach Policies</h3>
                <p>Search and select:</p>
                <p>✔ <code>AmazonDynamoDBFullAccess</code></p>
                <p>✔ <code>AWSLambdaBasicExecutionRole</code></p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 13: Name Role</h3>
                <p>Role name:</p>
            `,
            code: 'LambdaDynamoRole',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create role</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Create Lambda Function</h2>
                <p>This function will store and retrieve student data.</p>
                <h3>Step 14: Open Lambda</h3>
                <p>Search <strong>Lambda</strong> → open <strong>Lambda</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Create Function</h3>
                <p>Click <strong>Create function</strong>.</p>
                <p>Choose:</p>
                <p>✔ <strong>Author from scratch</strong></p>
                <p>Fill:</p>
                <ul>
                    <li><strong>Function name</strong> → <code>StudentAPI</code></li>
                    <li><strong>Runtime</strong> → <code>Python 3.x</code></li>
                    <li><strong>Execution role</strong> → <code>Use existing role</code></li>
                    <li><strong>Role</strong> → <code>LambdaDynamoRole</code></li>
                </ul>
                <p>Click <strong>Create function</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Add Lambda Code</h2>
                <h3>Step 16: Scroll to Code Section</h3>
                <p>Delete existing code.</p>
            `
        },
        {
            instruction: `
                <h3>Step 17: Paste Lambda Code</h3>
            `,
            code: `import json
import boto3
import uuid
from decimal import Decimal

dynamodb = boto3.resource('dynamodb')
table = dynamodb.Table('StudentTable')

class DecimalEncoder(json.JSONEncoder):
    def default(self, obj):
        if isinstance(obj, Decimal):
            return float(obj)
        return super(DecimalEncoder, self).default(obj)

def lambda_handler(event, context):
    try:
        http_method = event.get('httpMethod')

        if http_method == 'POST':
            body = json.loads(event.get('body', '{}'))
            student_id = str(uuid.uuid4())

            item = {
                'id': student_id,
                'name': body.get('name'),
                'age': body.get('age')
            }

            table.put_item(Item=item)

            return {
                'statusCode': 201,
                'body': json.dumps(item)
            }

        elif http_method == 'GET':
            student_id = event.get('pathParameters', {}).get('id')

            if not student_id:
                return {
                    'statusCode': 400,
                    'body': json.dumps({"error": "Missing ID"})
                }

            response = table.get_item(Key={'id': student_id})
            item = response.get('Item', {})

            return {
                'statusCode': 200,
                'body': json.dumps(item, cls=DecimalEncoder)
            }

        else:
            return {
                'statusCode': 400,
                'body': json.dumps({"error": "Unsupported method"})
            }

    except Exception as e:
        return {
            'statusCode': 500,
            'body': json.dumps({"error": str(e)})
        }`,
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 18: Deploy Function</h3>
                <p>Click <strong>Deploy</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6: Create REST API</h2>
                <h3>Step 19: Open API Gateway</h3>
                <p>Search <strong>API Gateway</strong> → open it.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Create API</h3>
                <p>Click <strong>REST API</strong> → click <strong>Build</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 21: Configure API</h3>
                <p><strong>API name</strong> → <code>StudentAPI</code></p>
                <p>Click <strong>Create API</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Create Resource & POST Method</h2>
                <h3>Step 22: Create Resource</h3>
                <p>Click <strong>Create Resource</strong>.</p>
                <p>Resource name:</p>
            `,
            code: 'student',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create Resource</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 23: Create POST Method</h3>
                <p>Select <strong>student</strong> resource.</p>
                <p>Click <strong>Create Method</strong> → choose <strong>POST</strong>.</p>
                <p>✔ Enable Lambda Proxy Integration</p>
                <p>✔ Choose Lambda → <code>StudentAPI</code></p>
                <p>Click <strong>Create Method</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Create GET Method with ID</h2>
                <h3>Step 24: Create Resource for ID</h3>
                <p>Click <strong>Create Resource</strong>.</p>
                <p>Resource name:</p>
            `,
            code: '{id}',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create Resource</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 25: Create GET Method</h3>
                <p>Select <strong>{id}</strong> resource.</p>
                <p>Click <strong>Create Method</strong> → choose <strong>GET</strong>.</p>
                <p>Enable Lambda proxy integration.</p>
                <p>Select Lambda → <code>StudentAPI</code>.</p>
                <p>Click <strong>Create Method</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9: Enable API Key Security</h2>
                <h3>Step 26: Enable API Key Requirement</h3>
                <p>Click <strong>POST</strong> → <strong>Method Request</strong> → <strong>Edit</strong>.</p>
                <p>Set:</p>
                <p><strong>API Key Required</strong> → <code>TRUE</code></p>
                <p>Save.</p>
                <p>Repeat same for <strong>GET</strong> method.</p>
            `
        },
        {
            instruction: `
                <h3>Step 27: Create API Key</h3>
                <p>Go to <strong>API Gateway</strong> → <strong>API Keys</strong>.</p>
                <p>Click <strong>Create API Key</strong>.</p>
                <p><strong>Name</strong> → <code>StudentKey</code></p>
                <p>Click <strong>Save</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 28: Create Usage Plan</h3>
                <p>Go to <strong>Usage Plans</strong> → <strong>Create</strong>.</p>
                <p><strong>Name</strong> → <code>StudentUsagePlan</code></p>
                <p>Disable throttling & quota.</p>
                <p>Click <strong>Create</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 29: Attach API Stage</h3>
                <p>Inside usage plan → click <strong>Add API Stage</strong>.</p>
                <p>Select:</p>
                <ul>
                    <li><strong>API</strong> → <code>StudentAPI</code></li>
                    <li><strong>Stage</strong> → <code>prod</code></li>
                </ul>
                <p>Click <strong>Add</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 30: Attach API Key</h3>
                <p>Click <strong>Add API Key</strong> → choose <strong>StudentKey</strong> → <strong>Add</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10: Deploy API</h2>
                <h3>Step 31:</h3>
                <p>Go to <strong>APIs</strong> → <strong>StudentAPI</strong>.</p>
                <p>Click <strong>Deploy API</strong>.</p>
                <p><strong>Stage</strong> → <code>New Stage</code></p>
                <p><strong>Stage name</strong> → <code>prod</code></p>
                <p>Click <strong>Deploy</strong>.</p>
                <p>Copy the <strong>Invoke URL</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 11: Test API Using Postman</h2>
                <h3>Step 32: Test POST Request</h3>
                <p>Open <strong>Postman</strong>.</p>
                <p><strong>Method</strong> → <code>POST</code></p>
                <p>URL:</p>
            `,
            code: 'InvokeURL/student',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Go to <strong>Headers</strong>:</p>
                <ul>
                    <li><code>x-api-key</code> → paste API key</li>
                    <li><code>Content-Type</code> → <code>application/json</code></li>
                </ul>
                <p>Go to <strong>Body</strong> → <strong>raw</strong> → <strong>JSON</strong>:</p>
            `,
            code: `{
  "name": "Amit",
  "age": 22
}`,
            codeLanguage: 'json'
        },
        {
            instruction: `
                <p>Click <strong>Send</strong>.</p>
                <p>You will receive an <strong>id</strong>.</p>
                <p>Copy this id.</p>
            `
        },
        {
            instruction: `
                <h3>Step 33: Test GET Request</h3>
                <p><strong>Method</strong> → <code>GET</code></p>
                <p>URL:</p>
            `,
            code: 'InvokeURL/student/{paste-id}',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Add headers again.</p>
                <p>Click <strong>Send</strong>.</p>
                <p>You will see student details.</p>
            `
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ DynamoDB table created</p>
                <p>✔ Lambda function stores & retrieves data</p>
                <p>✔ REST API created</p>
                <p>✔ API secured with key</p>
                <p>✔ Data stored & retrieved successfully</p>
            `
        },
        {
            instruction: `
                <h3>IMPORTANT NOTES</h3>
                <p>✔ Serverless architecture requires no servers.</p>
                <p>✔ DynamoDB stores data.</p>
                <p>✔ Lambda processes requests.</p>
                <p>✔ API Gateway exposes API.</p>
            `
        }
    ]
};

const skill9 = {
    title: 'Skill 9 — Connect Two Lambda Functions Using AWS Step Functions',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>Create two Lambda functions and connect them using AWS Step Functions so they run one after another automatically.</p>
            `
        },
        {
            instruction: `
                <h3>🟢 BEFORE YOU START</h3>
                <p>This experiment will:</p>
                <p>✔ create two Lambda functions</p>
                <p>✔ create a workflow (Step Function)</p>
                <p>✔ run both functions automatically</p>
                <p>✔ show execution results visually</p>
            `
        },
        {
            instruction: `
                <h2>PART 1: Login to AWS Console</h2>
                <h3>Step 1: Open Browser</h3>
                <p>Turn on your laptop.</p>
                <p>Open <strong>Google Chrome</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 2: Open AWS Website</h3>
                <p>Click the address bar.</p>
                <p>Type:</p>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 3: Sign in to AWS</h3>
                <p>Click <strong>Sign In</strong> (top right).</p>
                <p>Click <strong>Sign in to Console</strong>.</p>
                <p>Select <strong>Root user</strong>.</p>
                <p>Enter email → click <strong>Next</strong>.</p>
                <p>Enter password → click <strong>Sign in</strong>.</p>
                <p>Enter OTP if asked.</p>
                <p>✅ AWS Console Home appears.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2: Create First Lambda Function</h2>
                <p>This function will display a message.</p>
                <h3>Step 4: Open Lambda Service</h3>
                <p>Move to the search bar at the top.</p>
                <p>Click inside the search bar.</p>
                <p>Type:</p>
            `,
            code: 'Lambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Lambda</strong>.</p>
                <p>👉 Lambda dashboard opens.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Click Create Function</h3>
                <p>Click <strong>Create function</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Choose Function Type</h3>
                <p>Make sure <strong>Author from scratch</strong> is selected.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Enter Function Details</h3>
                <p>Function name:</p>
            `,
            code: 'FirstLambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Runtime:</p>
            `,
            code: 'Python 3.x',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Leave other settings default.</p>
                <p>Click <strong>Create function</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 8: Scroll to Code Editor</h3>
                <p>After creation, scroll down.</p>
                <p>You will see a code editor.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Replace Default Code</h3>
                <p>Select all existing code.</p>
                <p>Delete it.</p>
                <p>Paste:</p>
            `,
            code: `def lambda_handler(event, context):
    return {
        "statusCode": 200,
        "body": "Hello from First Lambda"
    }`,
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 10: Deploy Function</h3>
                <p>Click the <strong>Deploy</strong> button.</p>
                <p>✅ First Lambda function ready.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3: Create Second Lambda Function</h2>
                <p>This function will run after the first one.</p>
                <h3>Step 11: Open Lambda Dashboard Again</h3>
                <p>At the top left, click <strong>Lambda logo</strong> to return to functions list.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Click Create Function</h3>
                <p>Click <strong>Create function</strong> again.</p>
            `
        },
        {
            instruction: `
                <h3>Step 13: Enter Details</h3>
                <p>Function name:</p>
            `,
            code: 'SecondLambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Runtime:</p>
            `,
            code: 'Python 3.x',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create function</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Replace Code</h3>
                <p>Delete existing code and paste:</p>
            `,
            code: `def lambda_handler(event, context):
    return {
        "statusCode": 200,
        "body": "Welcome from Second Lambda"
    }`,
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 15: Deploy</h3>
                <p>Click <strong>Deploy</strong>.</p>
                <p>✅ Second Lambda ready.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4: Open Step Functions Service</h2>
                <p>Step Functions lets you create workflows.</p>
                <h3>Step 16: Use Search Bar</h3>
                <p>Click search bar at top.</p>
                <p>Type:</p>
            `,
            code: 'Step Functions',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>AWS Step Functions</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5: Create Workflow (State Machine)</h2>
                <h3>Step 17: Open State Machines</h3>
                <p>In left menu click <strong>State machines</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Click Create State Machine</h3>
                <p>Click <strong>Create state machine</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 19: Choose Authoring Method</h3>
                <p>Select:</p>
                <p>✔ <strong>Write your workflow in code</strong></p>
                <p>Click <strong>Continue</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Enter State Machine Name</h3>
                <p>State machine name:</p>
            `,
            code: 'StateMachine',
            codeLanguage: ''
        },
        {
            instruction: `
                <h2>PART 6: Define Workflow Steps</h2>
                <h3>Step 21: Open Code Editor</h3>
                <p>You will see a JSON editor.</p>
                <p>Delete any existing text.</p>
            `
        },
        {
            instruction: `
                <h3>Step 22: Paste Workflow Code</h3>
            `,
            code: `{
  "Comment": "Run two Lambda functions one after another",
  "StartAt": "FirstLambdaState",
  "States": {
    "FirstLambdaState": {
      "Type": "Task",
      "Resource": "arn:aws:states:::lambda:invoke",
      "Parameters": {
        "FunctionName": "FirstLambda"
      },
      "Next": "SecondLambdaState"
    },
    "SecondLambdaState": {
      "Type": "Task",
      "Resource": "arn:aws:states:::lambda:invoke",
      "Parameters": {
        "FunctionName": "SecondLambda"
      },
      "End": true
    }
  }
}`,
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 23: Continue Setup</h3>
                <p>Click <strong>Next</strong> or <strong>Continue</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 24: Create Execution Role</h3>
                <p>Select:</p>
                <p>✔ <strong>Create new role</strong></p>
                <p>This gives permission to run Lambda.</p>
            `
        },
        {
            instruction: `
                <h3>Step 25: Create State Machine</h3>
                <p>Click <strong>Create state machine</strong>.</p>
                <p>Wait a few seconds.</p>
                <p>✅ Workflow created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7: Run the Workflow</h2>
                <h3>Step 26: Start Execution</h3>
                <p>Click <strong>Start execution</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 27: Name Execution</h3>
                <p>Execution name:</p>
            `,
            code: 'TestExecution1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Start execution</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8: Watch Workflow Execution</h2>
                <h3>Step 28: Observe Graph View</h3>
                <p>You will see a flow diagram.</p>
                <p><strong>FirstLambda → SecondLambda</strong></p>
                <p>Boxes turn green when successful.</p>
            `
        },
        {
            instruction: `
                <h3>Step 29: Scroll Down to Table View</h3>
                <p>Scroll down.</p>
                <p>You will see:</p>
                <p>✔ FirstLambda executed</p>
                <p>✔ SecondLambda executed</p>
                <p>✔ Status: Succeeded</p>
            `
        },
        {
            instruction: `
                <h2>PART 9: View Output Messages</h2>
                <h3>Step 30: Click FirstLambdaState</h3>
                <p>You will see output:</p>
            `,
            code: 'Hello from First Lambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 31: Click SecondLambdaState</h3>
                <p>You will see:</p>
            `,
            code: 'Welcome from Second Lambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <h2>FINAL RESULT</h2>
                <p>✔ Two Lambda functions created</p>
                <p>✔ Step Function workflow created</p>
                <p>✔ Functions executed sequentially</p>
                <p>✔ Execution results visible</p>
                <p>✔ Workflow automation successful</p>
            `
        },
        {
            instruction: `
                <h3>WHY THIS IS USEFUL</h3>
                <p>✔ Automates multi-step processes</p>
                <p>✔ Used in real-world workflows</p>
                <p>✔ Provides visual monitoring</p>
            `
        }
    ]
};

// Map skill numbers to skill objects
const skillData = {
    1: skill1,
    2: skill2,
    3: skill3,
    4: skill4,
    5: skill5,
    6: skill6,
    7: skill7,
    8: skill8,
    9: skill9
};

// DOM Elements
const menuToggle = document.getElementById('menuToggle');
const sidebar = document.getElementById('sidebar');
const sidebarOverlay = document.getElementById('sidebarOverlay');
const contentTitle = document.getElementById('contentTitle');
const contentBody = document.getElementById('contentBody');
const navButtons = document.querySelectorAll('.nav-button');
const sidebarToggleBtn = document.getElementById('sidebarToggleBtn');
const sidebarCollapseBtn = document.getElementById('sidebarCollapseBtn');
const mainContent = document.getElementById('mainContent');
const awsFooter = document.querySelector('.aws-footer');

// Toggle sidebar on mobile
menuToggle.addEventListener('click', () => {
    sidebar.classList.toggle('open');
    sidebarOverlay.classList.toggle('active');
    document.body.classList.toggle('sidebar-open');
});

// Close sidebar when clicking overlay
sidebarOverlay.addEventListener('click', () => {
    sidebar.classList.remove('open');
    sidebarOverlay.classList.remove('active');
    document.body.classList.remove('sidebar-open');
});

// Sidebar toggle/collapse functionality (Desktop)
function toggleSidebar() {
    sidebar.classList.toggle('collapsed');
    mainContent.classList.toggle('sidebar-collapsed');
    if (awsFooter) {
        awsFooter.classList.toggle('sidebar-collapsed');
    }
    // Save preference to localStorage
    const isCollapsed = sidebar.classList.contains('collapsed');
    localStorage.setItem('sidebarCollapsed', isCollapsed);
}

// Sidebar toggle button in navbar
if (sidebarToggleBtn) {
    sidebarToggleBtn.addEventListener('click', toggleSidebar);
}

// Sidebar collapse button inside sidebar
if (sidebarCollapseBtn) {
    sidebarCollapseBtn.addEventListener('click', toggleSidebar);
}

// Restore sidebar state from localStorage
function restoreSidebarState() {
    const isCollapsed = localStorage.getItem('sidebarCollapsed') === 'true';
    if (isCollapsed && window.innerWidth > 768) {
        sidebar.classList.add('collapsed');
        mainContent.classList.add('sidebar-collapsed');
        if (awsFooter) {
            awsFooter.classList.add('sidebar-collapsed');
        }
    }
}

// Search bar functionality (navbar only)
function initializeContentSearch() {
    const navSearchInput = document.getElementById('searchInput');
    const searchBar = document.getElementById('navSearchBar');
    
    if (!navSearchInput || !searchBar) return;

    // Create search results dropdown
    let searchResultsDropdown = document.getElementById('navSearchResults');
    if (!searchResultsDropdown) {
        searchResultsDropdown = document.createElement('div');
        searchResultsDropdown.id = 'navSearchResults';
        searchResultsDropdown.className = 'nav-search-results-dropdown';
        searchBar.appendChild(searchResultsDropdown);
    }

    // Search functionality
    function performSearch(query) {
        if (!query.trim()) {
            searchResultsDropdown.classList.remove('active');
            searchResultsDropdown.innerHTML = '';
            return;
        }

        const results = [];
        const queryLower = query.toLowerCase();

        // Search through all skills
        for (const [skillNum, skill] of Object.entries(skillData)) {
            // Search in title
            if (skill.title.toLowerCase().includes(queryLower)) {
                results.push({
                    type: 'skill',
                    skillNum,
                    title: skill.title,
                    match: 'title'
                });
            }
            
            // Search in steps
            skill.steps.forEach((step, stepIndex) => {
                if (step.instruction && step.instruction.toLowerCase().includes(queryLower)) {
                    // Extract a snippet around the match
                    const plainText = step.instruction.replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
                    const matchIndex = plainText.toLowerCase().indexOf(queryLower);
                    const start = Math.max(0, matchIndex - 30);
                    const end = Math.min(plainText.length, matchIndex + query.length + 50);
                    const snippet = (start > 0 ? '...' : '') + plainText.substring(start, end) + (end < plainText.length ? '...' : '');
                    
                    results.push({
                        type: 'step',
                        skillNum,
                        stepIndex,
                        title: skill.title,
                        snippet: snippet,
                        match: 'content'
                    });
                }
                
                if (step.code && step.code.toLowerCase().includes(queryLower)) {
                    results.push({
                        type: 'code',
                        skillNum,
                        stepIndex,
                        title: skill.title,
                        code: step.code,
                        match: 'code'
                    });
                }
            });
        }

        // Display results
        if (results.length > 0) {
            const uniqueResults = results.slice(0, 8); // Limit to 8 results
            let html = '';
            
            uniqueResults.forEach(result => {
                html += `<div class="nav-search-result-item" data-skill="${result.skillNum}">`;
                html += `<div class="nav-search-result-title">Skill ${result.skillNum}: ${result.title}</div>`;
                
                if (result.snippet) {
                    html += `<div class="nav-search-result-snippet">${result.snippet}</div>`;
                } else if (result.code) {
                    html += `<div class="nav-search-result-code">${result.code}</div>`;
                } else if (result.match === 'title') {
                    html += `<div class="nav-search-result-meta">Matches skill title</div>`;
                }
                
                html += `</div>`;
            });
            
            searchResultsDropdown.innerHTML = html;
            searchResultsDropdown.classList.add('active');
            
            // Add click handlers to results
            searchResultsDropdown.querySelectorAll('.nav-search-result-item').forEach(item => {
                item.addEventListener('click', () => {
                    const skillNum = item.dataset.skill;
                    loadSkillContent(skillNum);
                    searchResultsDropdown.classList.remove('active');
                    navSearchInput.value = '';
                    navSearchInput.blur();
                });
            });
        } else {
            searchResultsDropdown.innerHTML = `<div class="nav-search-result-item nav-search-no-result">No results found for "${query}"</div>`;
            searchResultsDropdown.classList.add('active');
        }
    }

    // Input event listener
    navSearchInput.addEventListener('input', (e) => {
        performSearch(e.target.value);
    });

    // Close dropdown when clicking outside
    document.addEventListener('click', (e) => {
        if (!e.target.closest('.search-bar')) {
            searchResultsDropdown.classList.remove('active');
        }
    });

    // Close on Escape
    navSearchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            searchResultsDropdown.classList.remove('active');
            navSearchInput.blur();
        }
    });

    // Keyboard shortcut Alt+S to focus search
    document.addEventListener('keydown', (e) => {
        if (e.altKey && e.key.toLowerCase() === 's') {
            e.preventDefault();
            navSearchInput.focus();
        }
    });
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

// Create code block HTML with copy button
function createCodeBlock(code, language = '') {
    return `
        <div class="code-block">
            <div class="code-header">
                <span class="code-language">${language}</span>
                <button class="copy-btn">
                    <svg class="copy-icon" viewBox="0 0 24 24" width="14" height="14">
                        <path fill="currentColor" d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                    </svg>
                    Copy
                </button>
            </div>
            <pre><code>${escapeHtml(code)}</code></pre>
        </div>
    `;
}

// Render skill content from skill object
function renderSkillContent(skill) {
    if (!skill.steps || skill.steps.length === 0) {
        return '';
    }

    let html = '<div class="steps-container">';
    
    skill.steps.forEach((step, index) => {
        html += `<div class="step">`;
        
        if (step.instruction) {
            html += `<div class="step-instruction">${step.instruction}</div>`;
        }
        
        if (step.code) {
            html += createCodeBlock(step.code, step.codeLanguage || '');
        }
        
        html += `</div>`;
    });
    
    html += '</div>';
    return html;
}

// Update breadcrumb
function updateBreadcrumb(skillNumber) {
    const breadcrumbCurrent = document.getElementById('breadcrumbCurrent');
    if (breadcrumbCurrent) {
        breadcrumbCurrent.textContent = `Skill ${skillNumber}`;
    }
}

// Load skill content with enhanced animations
function loadSkillContent(skillNumber) {
    const skill = skillData[skillNumber];
    if (!skill) return;

    // Update active state
    navButtons.forEach(btn => btn.classList.remove('active'));
    document.querySelector(`[data-skill="${skillNumber}"]`).classList.add('active');

    // Update title
    contentTitle.textContent = skill.title;
    
    // Update breadcrumb
    updateBreadcrumb(skillNumber);

    // Add loading class for fade out
    contentBody.classList.add('loading');

    setTimeout(() => {
        // Render and load new content
        contentBody.innerHTML = renderSkillContent(skill);
        
        // Initialize copy buttons after content loads
        initializeCopyButtons();

        // Remove loading class for fade in
        contentBody.classList.remove('loading');
    }, 250);

    // Close sidebar on mobile after selection
    if (window.innerWidth <= 768) {
        sidebar.classList.remove('open');
        sidebarOverlay.classList.remove('active');
        document.body.classList.remove('sidebar-open');
    }
}

// Add click listeners to nav buttons
navButtons.forEach(button => {
    button.addEventListener('click', () => {
        const skillNumber = button.dataset.skill;
        loadSkillContent(skillNumber);
    });
});

// Initialize copy buttons for code blocks with checkmark animation
function initializeCopyButtons() {
    const codeBlocks = document.querySelectorAll('.code-block');
    codeBlocks.forEach(block => {
        const copyBtn = block.querySelector('.copy-btn');
        if (copyBtn && !copyBtn.hasAttribute('data-initialized')) {
            copyBtn.setAttribute('data-initialized', 'true');
            copyBtn.addEventListener('click', () => {
                const code = block.querySelector('code').textContent;
                navigator.clipboard.writeText(code).then(() => {
                    copyBtn.innerHTML = `
                        <svg class="copy-icon" viewBox="0 0 24 24" width="14" height="14">
                            <path fill="currentColor" d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z"/>
                        </svg>
                        Copied!
                    `;
                    copyBtn.classList.add('copied');
                    setTimeout(() => {
                        copyBtn.innerHTML = `
                            <svg class="copy-icon" viewBox="0 0 24 24" width="14" height="14">
                                <path fill="currentColor" d="M16 1H4c-1.1 0-2 .9-2 2v14h2V3h12V1zm3 4H8c-1.1 0-2 .9-2 2v14c0 1.1.9 2 2 2h11c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2zm0 16H8V7h11v14z"/>
                            </svg>
                            Copy
                        `;
                        copyBtn.classList.remove('copied');
                    }, 1500);
                }).catch(err => {
                    console.error('Failed to copy:', err);
                });
            });
        }
    });
}

// Account dropdown functionality
function initializeAccountDropdown() {
    const accountDropdown = document.getElementById('accountDropdown');
    const accountBtn = document.getElementById('accountBtn');
    
    if (accountBtn && accountDropdown) {
        accountBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            accountDropdown.classList.toggle('open');
        });
        
        // Close dropdown when clicking outside
        document.addEventListener('click', (e) => {
            if (!accountDropdown.contains(e.target)) {
                accountDropdown.classList.remove('open');
            }
        });
        
        // Close dropdown on escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                accountDropdown.classList.remove('open');
            }
        });
    }
}

// Make functions available globally
window.createCodeBlock = createCodeBlock;
window.loadSkillContent = loadSkillContent;

// Load initial content
// Create favicon with white background
function createFaviconWithBackground() {
    const canvas = document.createElement('canvas');
    canvas.width = 32;
    canvas.height = 32;
    const ctx = canvas.getContext('2d');
    
    // Draw white circular background
    ctx.fillStyle = '#ffffff';
    ctx.beginPath();
    ctx.arc(16, 16, 16, 0, Math.PI * 2);
    ctx.fill();
    
    // Load and draw logo
    const img = new Image();
    img.onload = function() {
        ctx.drawImage(img, 4, 4, 24, 24);
        const link = document.querySelector("link[rel='icon']");
        if (link) {
            link.href = canvas.toDataURL('image/png');
        }
    };
    img.src = 'logo.png';
}

// Editable account name functionality
function initializeEditableName() {
    const accountName = document.getElementById('accountName');
    if (!accountName) return;
    
    // Load saved name from localStorage
    const savedName = localStorage.getItem('accountName');
    if (savedName) {
        accountName.textContent = savedName;
    }
    
    // Handle click to edit
    accountName.addEventListener('click', (e) => {
        e.stopPropagation(); // Prevent dropdown from toggling
        
        const currentName = accountName.textContent;
        const input = document.createElement('input');
        input.type = 'text';
        input.value = currentName;
        input.className = 'account-name-input';
        
        // Replace span with input
        accountName.style.display = 'none';
        accountName.parentNode.insertBefore(input, accountName);
        input.focus();
        input.select();
        
        // Save on blur or Enter
        function saveName() {
            const newName = input.value.trim() || 'User';
            accountName.textContent = newName;
            localStorage.setItem('accountName', newName);
            input.remove();
            accountName.style.display = '';
        }
        
        input.addEventListener('blur', saveName);
        input.addEventListener('keydown', (e) => {
            if (e.key === 'Enter') {
                saveName();
            } else if (e.key === 'Escape') {
                input.remove();
                accountName.style.display = '';
            }
        });
        
        // Prevent click from triggering parent button
        input.addEventListener('click', (e) => e.stopPropagation());
    });
}

document.addEventListener('DOMContentLoaded', () => {
    createFaviconWithBackground();
    loadSkillContent(1);
    initializeAccountDropdown();
    restoreSidebarState();
    initializeContentSearch();
    initializeEditableName();
});
