// Skill data objects - add your content here
// Each skill has: title, steps (array of step objects)
// Each step has: instruction (text/HTML), code (optional), codeLanguage (optional)

const skill1 = {
    title: 'Practical 1 — Create CloudWatch Billing Alarm and Identity and Access Management (IAM)',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will:</p>
                <ol>
                    <li>Configure billing preferences.</li>
                    <li>Create a CloudWatch billing alarm.</li>
                    <li>Create a new IAM user.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Login Page</h3>
                <ol>
                    <li>Open Google Chrome on your laptop.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>You will see the AWS homepage.</p>
                <ol start="4">
                    <li>In the top right corner click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong> option.</li>
                    <li>Enter the root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter the password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If MFA (Multi Factor Authentication) is enabled:</p>
                <ol>
                    <li>You will see a message saying <strong>Additional verification required</strong>.</li>
                    <li>Enter the MFA code from your authentication device.</li>
                    <li>Click <strong>Sign in</strong> again.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Configure Billing Preferences</h2>
                <h3>Step 3: Open Billing and Cost Management</h3>
                <ol>
                    <li>At the top of the AWS console you will see a search bar.</li>
                    <li>Click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'Billing and Cost Management',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="4">
                    <li>From the dropdown results select <strong>Billing and Cost Management</strong>.</li>
                </ol>
                <p>The billing dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Set Invoice Delivery Preferences</h3>
                <ol>
                    <li>Look at the left side navigation panel.</li>
                    <li>You will see several billing options.</li>
                </ol>
                <p>Click <strong>Billing Preferences</strong>.</p>
                <ol start="3">
                    <li>Scroll slightly down until you see <strong>Invoice delivery preferences</strong>.</li>
                    <li>Click the <strong>Edit</strong> button.</li>
                    <li>Enter the email address where you want to receive invoices.</li>
                    <li>Click <strong>Update</strong>.</li>
                </ol>
                <p>You will see a confirmation message:</p>
                <p><em>"Your invoice delivery preferences were updated successfully".</em></p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Configure Billing Alerts</h2>
                <h3>Step 5: Set Alert Preferences</h3>
                <ol>
                    <li>In the same billing section look for <strong>Alert Preferences</strong>.</li>
                    <li>Click <strong>Edit</strong>.</li>
                    <li>Enter your email address for receiving billing alerts.</li>
                    <li>Click <strong>Update</strong>.</li>
                </ol>
                <p>You will see a confirmation message saying:</p>
                <p><em>"Your alert preferences were updated successfully".</em></p>
                <p>You will also receive an email notification.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Create CloudWatch Billing Alarm</h2>
                <h3>Step 6: Open CloudWatch Service</h3>
                <ol>
                    <li>At the top search bar type:</li>
                </ol>
            `,
            code: 'CloudWatch',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="2">
                    <li>Click <strong>CloudWatch</strong> service.</li>
                </ol>
                <p>CloudWatch dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Navigate to Alarms</h3>
                <ol>
                    <li>In the left side menu click <strong>Alarms</strong>.</li>
                    <li>Then click <strong>All alarms</strong>.</li>
                    <li>Click the <strong>Create alarm</strong> button.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 8: Select Metric</h3>
                <ol>
                    <li>Click <strong>Select metric</strong>.</li>
                    <li>Choose <strong>Usage</strong>.</li>
                    <li>Click <strong>By AWS Resource</strong>.</li>
                </ol>
                <p>You will now see many AWS service metrics.</p>
                <ol start="4">
                    <li>In the search box type:</li>
                </ol>
            `,
            code: 'EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="5">
                    <li>Select any EC2 metric.</li>
                    <li>Click <strong>Select metric</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 9: Configure Alarm Conditions</h3>
                <p>Scroll down to the <strong>Conditions</strong> section.</p>
                <ol>
                    <li>Threshold Type ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ Select <strong>Static</strong>.</li>
                    <li>Condition ÃƒÂ¢Ã¢â‚¬Â Ã¢â‚¬â„¢ Select <strong>Greater/Equal</strong>.</li>
                </ol>
                <p>Set the threshold value:</p>
            `,
            code: '10',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>You will see a graph showing the threshold line at 10.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Configure Notifications</h3>
                <ol>
                    <li>Choose <strong>Create new topic</strong>.</li>
                </ol>
                <p>Enter topic name:</p>
            `,
            code: 'BillingAlertTopic',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="2">
                    <li>Enter your email address.</li>
                    <li>Click <strong>Create topic</strong>.</li>
                </ol>
                <p>Scroll down and click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 11: Configure Alarm Details</h3>
                <p>Alarm Name:</p>
            `,
            code: 'A1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Description:</p>
            `,
            code: 'GET BUDGET COST',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Create Alarm</h3>
                <p>Scroll down and click <strong>Create alarm</strong>.</p>
                <p>The alarm <strong>A1</strong> will be created successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Confirm Email Subscription</h2>
                <p>Amazon will not send notifications until email subscription is confirmed.</p>
                <ol>
                    <li>Open your Gmail account.</li>
                    <li>Look for an email with subject:</li>
                </ol>
            `,
            code: 'AWS Notification ÃƒÂ¢Ã¢â€šÂ¬Ã¢â‚¬Å“ Subscription Confirmation',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Open the email.</li>
                    <li>Click <strong>Confirm Subscription</strong>.</li>
                </ol>
                <p>Your billing alarm notification system is now active.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Create IAM User</h2>
                <h3>Step 13: Open IAM Service</h3>
                <ol>
                    <li>Go back to the AWS Console Home.</li>
                    <li>Click the top search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'IAM',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="4">
                    <li>Click <strong>IAM</strong>.</li>
                </ol>
                <p>IAM dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Navigate to Users</h3>
                <ol>
                    <li>In the left menu look for <strong>Access Management</strong>.</li>
                    <li>Click <strong>Users</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 15: Create New User</h3>
                <ol>
                    <li>Click <strong>Create user</strong>.</li>
                    <li>Enter a user name.</li>
                </ol>
                <p>Example:</p>
            `,
            code: 'studentuser',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Set a custom password.</li>
                </ol>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 16: Assign Permissions</h3>
                <ol>
                    <li>Choose <strong>Attach policies directly</strong>.</li>
                    <li>Search for:</li>
                </ol>
            `,
            code: 'AmazonS3FullAccess',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Select the policy.</li>
                </ol>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 17: Review and Create User</h3>
                <p>You will see a <strong>Permission Summary</strong> page.</p>
                <ol>
                    <li>Verify the selected permissions.</li>
                    <li>Click <strong>Create user</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 18: Download Login Details</h3>
                <p>After user creation you will see a success page.</p>
                <ol>
                    <li>Click <strong>Download .csv file</strong>.</li>
                </ol>
                <p>This file contains:</p>
                <ul>
                    <li>username</li>
                    <li>password</li>
                    <li>console login URL</li>
                </ul>
                <p>Save this file safely.</p>
            `
        },
        {
            instruction: `
                <h3>Step 19: Return to Users List</h3>
                <p>Click <strong>Return to users list</strong>.</p>
                <p>You will now see the newly created IAM user.</p>
            `
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Configured billing preferences</li>
                    <li>Created a CloudWatch billing alarm</li>
                    <li>Confirmed email subscription</li>
                    <li>Created an IAM user with permissions</li>
                </ul>
            `
        }
    ]
};

const skill2 = {
    title: 'Practical 2 — Create Custom VPC and Display Network Components',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will create your own Virtual Private Cloud (VPC) and configure networking components such as subnets, route tables, and Internet Gateway.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open Google Chrome on your laptop.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>Look at the top right corner.</li>
                    <li>Click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter your AWS root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter your password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If Multi Factor Authentication is enabled:</p>
                <ol>
                    <li>Enter the MFA verification code.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Open VPC Dashboard</h2>
                <h3>Step 3: Search for VPC Service</h3>
                <ol>
                    <li>At the top of the AWS Console you will see a search bar.</li>
                    <li>Click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'VPC',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="4">
                    <li>From the search results click <strong>VPC</strong>.</li>
                </ol>
                <p>The <strong>VPC Dashboard</strong> will open.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Create a Custom VPC</h2>
                <h3>Step 4: Create New VPC</h3>
                <ol>
                    <li>In the left side navigation menu click <strong>Your VPCs</strong>.</li>
                    <li>On the right side click the <strong>Create VPC</strong> button.</li>
                </ol>
                <p>You will see a configuration page.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Configure VPC Settings</h3>
                <ol>
                    <li>Under <strong>Resources to create</strong>, choose <strong>VPC only</strong>.</li>
                </ol>
                <p>Now fill the details:</p>
                <p>Name tag</p>
            `,
            code: 'my-custom-vpc',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>IPv4 CIDR block</p>
            `,
            code: '10.0.0.0/16',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Leave the remaining options as default.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Create the VPC</h3>
                <p>Scroll down to the bottom of the page.</p>
                <p>Click <strong>Create VPC</strong>.</p>
                <p>A confirmation message will appear saying the VPC was created successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Create Subnets</h2>
                <p>Subnets divide the VPC into smaller networks.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Open Subnets Page</h3>
                <ol>
                    <li>In the left navigation panel click <strong>Subnets</strong>.</li>
                    <li>You will see a list of existing subnets.</li>
                </ol>
                <p>Click <strong>Create subnet</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 8: Create Public Subnet</h3>
                <p>Fill the following details.</p>
                <p>Select VPC</p>
            `,
            code: 'my-custom-vpc',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Subnet name</p>
            `,
            code: 'public-subnet',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Availability Zone</p>
                <p>Select any available zone</p>
                <p>IPv4 subnet CIDR block</p>
            `,
            code: '10.0.1.0/24',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>After entering the details click <strong>Create subnet</strong>.</p>
                <p>You will see a message confirming that <strong>public-subnet was created</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Create Private Subnet</h3>
                <p>Click <strong>Create subnet</strong> again.</p>
                <p>Enter the details.</p>
                <p>Select VPC</p>
            `,
            code: 'my-custom-vpc',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Subnet name</p>
            `,
            code: 'private-subnet',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Availability Zone</p>
                <p>Select any available zone</p>
                <p>IPv4 subnet CIDR block</p>
            `,
            code: '10.0.2.0/24',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create subnet</strong>.</p>
                <p>Now both subnets are created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Create Internet Gateway</h2>
                <p>The Internet Gateway allows instances in public subnet to access the internet.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Open Internet Gateways</h3>
                <ol>
                    <li>In the left menu click <strong>Internet Gateways</strong>.</li>
                    <li>Click the <strong>Create internet gateway</strong> button.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 11: Configure Internet Gateway</h3>
                <p>Name tag</p>
            `,
            code: 'my-igw',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create internet gateway</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Attach Internet Gateway to VPC</h3>
                <ol>
                    <li>Select the newly created gateway <strong>my-igw</strong>.</li>
                    <li>Click <strong>Actions</strong>.</li>
                    <li>Select <strong>Attach to VPC</strong>.</li>
                </ol>
                <p>From the dropdown choose</p>
            `,
            code: 'my-custom-vpc',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Attach internet gateway</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Create Route Table</h2>
                <p>Route tables control how traffic moves inside the network.</p>
            `
        },
        {
            instruction: `
                <h3>Step 13: Open Route Tables</h3>
                <ol>
                    <li>In the left menu click <strong>Route Tables</strong>.</li>
                    <li>Click <strong>Create route table</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 14: Configure Route Table</h3>
                <p>Enter the following:</p>
                <p>Name</p>
            `,
            code: 'public-rt',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>VPC</p>
            `,
            code: 'my-custom-vpc',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create route table</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Add Internet Route</h3>
                <ol>
                    <li>Select the route table <strong>public-rt</strong>.</li>
                    <li>Click the <strong>Routes</strong> tab.</li>
                    <li>Click <strong>Edit routes</strong>.</li>
                    <li>Click <strong>Add route</strong>.</li>
                </ol>
                <p>Enter the following:</p>
                <p>Destination</p>
            `,
            code: '0.0.0.0/0',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Target</p>
                <p>Internet Gateway</p>
                <p>Select <strong>my-igw</strong>.</p>
                <p>Click <strong>Save changes</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — Associate Subnet with Route Table</h2>
                <h3>Step 16: Associate Public Subnet</h3>
                <ol>
                    <li>With <strong>public-rt</strong> selected, click <strong>Subnet associations</strong>.</li>
                    <li>Click <strong>Edit subnet associations</strong>.</li>
                </ol>
                <p>You will see the list of subnets.</p>
                <ol start="3">
                    <li>Select <strong>public-subnet</strong>.</li>
                    <li>Click <strong>Save associations</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h2>PART 8 — Enable Auto Assign Public IP</h2>
                <h3>Step 17: Configure Public Subnet</h3>
                <ol>
                    <li>Go back to <strong>Subnets</strong>.</li>
                    <li>Select <strong>public-subnet</strong>.</li>
                    <li>Click <strong>Actions</strong>.</li>
                    <li>Click <strong>Edit subnet settings</strong>.</li>
                </ol>
                <p>You will see an option:</p>
                <p><strong>Enable auto-assign public IPv4 address</strong></p>
                <p>Check this option.</p>
                <p>Click <strong>Save</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Created a custom VPC</li>
                    <li>Created public and private subnets</li>
                    <li>Created an Internet Gateway</li>
                    <li>Configured a route table</li>
                    <li>Enabled public IP assignment for the subnet</li>
                </ul>
                <p>Your custom VPC network setup is now ready.</p>
            `
        }
    ]
};

const skill3 = {
    title: 'Practical 3 — Launch EC2 Instance and Deploy a Web Application',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will launch an Amazon EC2 instance and deploy a simple web application on the EC2 server.</p>
                <p>Amazon EC2 (Elastic Compute Cloud) is a service that provides virtual servers in the cloud where users can run applications.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open Google Chrome on your computer.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>Look at the top right corner.</li>
                    <li>Click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter your AWS root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter your password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If Multi-Factor Authentication is enabled:</p>
                <ol>
                    <li>Enter the MFA code from your authentication device.</li>
                    <li>Click <strong>Sign in</strong> again.</li>
                </ol>
                <p>You will now see the <strong>AWS Management Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Launch EC2 Instance</h2>
                <h3>Step 3: Open EC2 Service</h3>
                <ol>
                    <li>At the top of the AWS console you will see a search bar.</li>
                    <li>Click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="4">
                    <li>From the search results select <strong>EC2</strong>.</li>
                </ol>
                <p>The EC2 dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Start Instance Creation</h3>
                <ol>
                    <li>On the EC2 dashboard locate the button <strong>Launch Instance</strong>.</li>
                    <li>Click <strong>Launch Instance</strong>.</li>
                </ol>
                <p>You will now see the instance configuration page.</p>
            `
        },
        {
            instruction: `
                <h3>Step 5: Enter Instance Name</h3>
                <p>Under <strong>Name and tags</strong> section enter the instance name.</p>
                <p>Example:</p>
            `,
            code: 'MyEC2Server',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 6: Select Amazon Machine Image (AMI)</h3>
                <p>Scroll down to the <strong>Application and OS Images</strong> section.</p>
                <ol>
                    <li>Select <strong>Amazon Linux 2 AMI</strong>.</li>
                </ol>
                <p>Amazon Linux is commonly used for web servers.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Select Instance Type</h3>
                <p>Scroll down to <strong>Instance Type</strong>.</p>
                <p>Select:</p>
            `,
            code: 't2.micro',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>This instance type is eligible for the AWS Free Tier.</p>
            `
        },
        {
            instruction: `
                <h3>Step 8: Create or Select Key Pair</h3>
                <p>Scroll down to <strong>Key pair (login)</strong>.</p>
                <p>You must create a key pair to connect to the instance.</p>
                <ol>
                    <li>Click <strong>Create new key pair</strong>.</li>
                    <li>Enter a key pair name.</li>
                </ol>
                <p>Example:</p>
            `,
            code: 'ec2key',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Select key pair type:</li>
                </ol>
            `,
            code: 'RSA',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="4">
                    <li>Click <strong>Create key pair</strong>.</li>
                </ol>
                <p>The <strong>.pem file will automatically download</strong> to your computer.</p>
                <p>Save this file safely because it is required to connect to the EC2 instance.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Configure Security Group</h3>
                <p>Scroll to <strong>Network settings</strong>.</p>
                <p>You need to allow access for SSH and HTTP.</p>
                <p>Configure the following rules:</p>
                <p><strong>SSH</strong><br>Port: 22<br>Source: My IP</p>
                <p><strong>HTTP</strong><br>Port: 80<br>Source: Anywhere (0.0.0.0/0)</p>
                <p>These rules allow you to connect to the server and access the web page.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Launch the Instance</h3>
                <p>Scroll to the bottom of the page.</p>
                <p>Click <strong>Launch Instance</strong>.</p>
                <p>You will see a message saying the instance was launched successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Connect to EC2 using MobaXterm</h2>
                <h3>Step 11: Download MobaXterm</h3>
                <p>MobaXterm is a terminal application used to connect to remote servers.</p>
                <ol>
                    <li>Open a new browser tab.</li>
                    <li>Go to the following website:</li>
                </ol>
            `,
            code: 'https://mobaxterm.mobatek.net/download-home-edition.html',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Download the <strong>Home Edition</strong> version.</li>
                    <li>Install the application on your computer.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 12: Open MobaXterm</h3>
                <ol>
                    <li>Launch the <strong>MobaXterm</strong> application.</li>
                    <li>Click <strong>Session</strong>.</li>
                    <li>Choose <strong>SSH</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 13: Connect to EC2 Instance</h3>
                <p>Go back to the AWS EC2 console.</p>
                <ol>
                    <li>Click <strong>Instances</strong> in the left menu.</li>
                    <li>Select the instance you created.</li>
                </ol>
                <p>You will see details of the instance.</p>
                <ol start="3">
                    <li>Copy the <strong>Public IPv4 address</strong>.</li>
                </ol>
                <p>Now go back to MobaXterm.</p>
                <ol start="4">
                    <li>Paste the Public IP address in the <strong>Remote host</strong> field.</li>
                    <li>Select the option <strong>Specify username</strong> and enter:</li>
                </ol>
            `,
            code: 'ec2-user',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="6">
                    <li>Click <strong>Advanced SSH settings</strong>.</li>
                    <li>Browse and select the <strong>.pem key file</strong> you downloaded earlier.</li>
                </ol>
                <p>Click <strong>OK</strong> to connect.</p>
                <p>You are now connected to the EC2 server terminal.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Update the Server</h2>
                <h3>Step 14: Update System Packages</h3>
                <p>In the terminal type the following command:</p>
            `,
            code: 'sudo yum update -y',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>This command updates all system packages.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Install Web Server</h2>
                <h3>Step 15: Install Apache Web Server</h3>
                <p>Type the following command:</p>
            `,
            code: 'sudo yum install httpd -y',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>Apache web server will be installed.</p>
            `
        },
        {
            instruction: `
                <h3>Step 16: Start Web Server</h3>
                <p>Type:</p>
            `,
            code: 'sudo systemctl start httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 17: Enable Web Server on Boot</h3>
                <p>Type:</p>
            `,
            code: 'sudo systemctl enable httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>This ensures the web server starts automatically when the instance starts.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Deploy Web Application</h2>
                <h3>Step 18: Move to Web Directory</h3>
                <p>Type the following command:</p>
            `,
            code: 'cd /var/www/html',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>This directory stores website files.</p>
            `
        },
        {
            instruction: `
                <h3>Step 19: Create Web Page</h3>
                <p>Type:</p>
            `,
            code: 'sudo nano index.html',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>or</p>
            `,
            code: 'sudo vim index.html',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Add Website Content</h3>
                <p>Inside the file type the following text:</p>
            `,
            code: 'Application Successfully Deployed on EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Save and exit the editor.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — Access the Application</h2>
                <h3>Step 21: Open Browser</h3>
                <ol>
                    <li>Go back to the EC2 dashboard.</li>
                    <li>Copy the <strong>Public IPv4 Address</strong>.</li>
                </ol>
                <p>Open a new browser tab.</p>
                <p>Paste the Public IP address in the address bar:</p>
            `,
            code: 'http://PUBLIC-IP',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>You will see the message:</p>
            `,
            code: 'Application Successfully Deployed on EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Launched an EC2 instance</li>
                    <li>Connected to the instance using SSH</li>
                    <li>Installed Apache Web Server</li>
                    <li>Deployed a simple web application</li>
                    <li>Accessed the application using the public IP address</li>
                </ul>
            `
        }
    ]
};

const skill4 = {
    title: 'Practical 4 — Launch EC2 Instance and Deploy a Website Template',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will launch an EC2 machine and deploy a ready-made website template on the server.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open Google Chrome on your laptop.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>In the top right corner click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter the root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter your password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If MFA is enabled:</p>
                <ol>
                    <li>Enter the MFA verification code.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Launch EC2 Instance</h2>
                <h3>Step 3: Open EC2 Service</h3>
                <ol>
                    <li>At the top of the AWS console you will see a search bar.</li>
                    <li>Click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="4">
                    <li>From the search results click <strong>EC2</strong>.</li>
                </ol>
                <p>The EC2 dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Open Instance Creation Page</h3>
                <ol>
                    <li>On the EC2 dashboard locate the <strong>Launch Instance</strong> button.</li>
                    <li>Click <strong>Launch Instance</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 5: Enter Instance Name</h3>
                <p>Under <strong>Name and tags</strong>, enter the instance name.</p>
                <p>Example:</p>
            `,
            code: 'machine1',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 6: Select Amazon Machine Image</h3>
                <p>Scroll down to the <strong>Application and OS Images (AMI)</strong> section.</p>
                <ol>
                    <li>Click <strong>Browse more AMIs</strong>.</li>
                    <li>Select the <strong>first available Amazon Linux image</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 7: Select Key Pair</h3>
                <p>Scroll down to <strong>Key pair (login)</strong>.</p>
                <p>Select the <strong>default key pair</strong> if it already exists.</p>
                <p>If a key pair is not available, create one.</p>
            `
        },
        {
            instruction: `
                <h3>Step 8: Configure Network Settings</h3>
                <p>Scroll down to the <strong>Network settings</strong> section.</p>
                <p>Make sure the following options are selected:</p>
                <p><strong>SSH</strong><br>Port: 22</p>
                <p><strong>HTTP</strong><br>Port: 80</p>
                <p>These allow remote access and web traffic.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Launch the Instance</h3>
                <p>Scroll to the bottom of the page.</p>
                <p>Click <strong>Launch Instance</strong>.</p>
                <p>You will see a message saying the instance was launched successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Connect to EC2 Instance</h2>
                <h3>Step 10: Open Instance List</h3>
                <ol>
                    <li>In the EC2 dashboard click <strong>Instances</strong> in the left menu.</li>
                    <li>You will see the instance list.</li>
                </ol>
                <p>Locate the instance named:</p>
            `,
            code: 'machine1',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 11: Open Instance Details</h3>
                <ol>
                    <li>Click the <strong>Instance ID</strong> of machine1.</li>
                </ol>
                <p>This opens the instance details page.</p>
            `
        },
        {
            instruction: `
                <h3>Step 12: Connect to the Instance</h3>
                <ol>
                    <li>Click the <strong>Connect</strong> button at the top.</li>
                    <li>Choose <strong>EC2 Instance Connect</strong>.</li>
                    <li>Click <strong>Connect</strong>.</li>
                </ol>
                <p>A terminal window will open inside the browser.</p>
                <p>You are now connected to the EC2 server.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Install and Configure Web Server</h2>
                <p>Now we will install Apache web server and deploy a website template.</p>
            `
        },
        {
            instruction: `
                <h3>Step 13: Switch to Root User</h3>
                <p>In the terminal type the following command:</p>
            `,
            code: 'sudo su -',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Update System Packages</h3>
                <p>Type the following command:</p>
            `,
            code: 'yum update -y',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Install Apache Web Server</h3>
                <p>Type the following command:</p>
            `,
            code: 'yum install -y httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>This installs the Apache web server.</p>
            `
        },
        {
            instruction: `
                <h3>Step 16: Check Apache Status</h3>
                <p>Type:</p>
            `,
            code: 'systemctl status httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>You will see the service status.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Download Website Template</h2>
                <h3>Step 17: Create a Temporary Folder</h3>
                <p>Type:</p>
            `,
            code: 'mkdir temp',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Enter the Folder</h3>
                <p>Type:</p>
            `,
            code: 'cd temp',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 19: Download Website Template</h3>
                <p>Type the following command:</p>
            `,
            code: 'wget -O edu.zip https://templatemo.com/download/templatemo_569_edu_meeting',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>This downloads a website template file.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Extract the Template</h3>
                <p>Type:</p>
            `,
            code: 'unzip edu.zip',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 21: Open Extracted Folder</h3>
                <p>Type:</p>
            `,
            code: 'cd templatemo_569_edu_meeting',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Deploy Website Files</h2>
                <h3>Step 22: Move Website Files to Web Server Directory</h3>
                <p>Type:</p>
            `,
            code: 'mv * /var/www/html/',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>This moves the website files to the Apache web server directory.</p>
            `
        },
        {
            instruction: `
                <h3>Step 23: Restart Apache Server</h3>
                <p>Type:</p>
            `,
            code: 'systemctl restart httpd',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>The website is now deployed.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — Access the Website</h2>
                <h3>Step 24: Open the Website in Browser</h3>
                <ol>
                    <li>Go back to the EC2 Instances page.</li>
                    <li>Copy the <strong>Public IPv4 Address</strong> of machine1.</li>
                </ol>
                <p>Open a new browser tab.</p>
                <p>Paste the Public IP address:</p>
            `,
            code: 'http://PUBLIC-IP',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Press <strong>Enter</strong>.</p>
                <p>You will now see the deployed website template running on the EC2 server.</p>
            `
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Created an EC2 instance</li>
                    <li>Connected to the server</li>
                    <li>Installed Apache Web Server</li>
                    <li>Downloaded a website template</li>
                    <li>Deployed the website on EC2</li>
                    <li>Accessed the website using the public IP address</li>
                </ul>
            `
        }
    ]
};

const skill5 = {
    title: 'Practical 5 — Create an S3 Bucket and Host a Static Website with and without CloudFront',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will create an Amazon S3 bucket, upload website files, enable static website hosting, and access the website using both S3 and CloudFront.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open <strong>Google Chrome</strong> on your laptop.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>In the top right corner click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter the root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter your password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If MFA is enabled:</p>
                <ol>
                    <li>Enter the verification code.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Create an S3 Bucket</h2>
                <h3>Step 3: Open S3 Service</h3>
                <ol>
                    <li>At the top of the AWS console locate the search bar.</li>
                    <li>Click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'S3',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="4">
                    <li>From the search results click <strong>S3</strong>.</li>
                </ol>
                <p>The S3 dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Create Bucket</h3>
                <ol>
                    <li>On the S3 dashboard click <strong>Create bucket</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 5: Configure Bucket Name</h3>
                <p>In the bucket creation page enter the bucket name.</p>
                <p>Example:</p>
            `,
            code: 'cisbucketslabs',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Note:</strong> Bucket names must be globally unique.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Create the Bucket</h3>
                <p>Scroll to the bottom of the page.</p>
                <p>Click <strong>Create bucket</strong>.</p>
                <p>You will see a confirmation message saying the bucket was created successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Download Website Template</h2>
                <h3>Step 7: Search for Free Website Templates</h3>
                <p>Open a new browser tab.</p>
                <ol>
                    <li>Go to Google.</li>
                    <li>Search for:</li>
                </ol>
            `,
            code: 'css free templates',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Open the website <strong>templatemo.com</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 8: Select Template</h3>
                <ol>
                    <li>Click <strong>HTML Templates</strong>.</li>
                    <li>Select the template named <strong>Winter Gallery</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 9: Download Template</h3>
                <ol>
                    <li>Click <strong>Download</strong>.</li>
                    <li>The template file will download as a ZIP file.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 10: Extract Files</h3>
                <ol>
                    <li>Go to your <strong>Downloads</strong> folder.</li>
                    <li>Right-click the downloaded ZIP file.</li>
                    <li>Click <strong>Extract Here</strong> or <strong>Extract All</strong>.</li>
                </ol>
                <p>You will see a folder containing HTML, CSS, and image files.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Upload Website Files to S3</h2>
                <h3>Step 11: Open S3 Bucket</h3>
                <p>Go back to the AWS S3 page.</p>
                <ol>
                    <li>Click the bucket name you created earlier.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 12: Upload Files</h3>
                <ol>
                    <li>Click <strong>Upload</strong>.</li>
                    <li>Click <strong>Add files</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 13: Select Files</h3>
                <p>Browse to the extracted template folder.</p>
                <p>Select the following files (example):</p>
            `,
            code: 'index.html\nCSS folder\nImages folder',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Upload</strong>.</p>
                <p>Wait until the upload process finishes.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Enable Static Website Hosting</h2>
                <h3>Step 14: Open Properties</h3>
                <ol>
                    <li>Inside the S3 bucket page click the <strong>Properties</strong> tab.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 15: Enable Static Website Hosting</h3>
                <p>Scroll down until you find <strong>Static website hosting</strong>.</p>
                <ol>
                    <li>Click <strong>Edit</strong>.</li>
                    <li>Select <strong>Enable</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 16: Configure Website Settings</h3>
                <p>Enter the following:</p>
                <p><strong>Index document:</strong></p>
            `,
            code: 'index.html',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Error document:</strong></p>
            `,
            code: 'index.html',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Save changes</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 17: Open Website Link</h3>
                <p>After enabling static hosting, AWS provides a <strong>Bucket Website Endpoint URL</strong>.</p>
                <ol>
                    <li>Copy the link.</li>
                    <li>Open a new browser tab.</li>
                    <li>Paste the link.</li>
                </ol>
                <p>Press <strong>Enter</strong>.</p>
                <p>Your website will appear.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Make Files Public</h2>
                <h3>Step 18: Disable Block Public Access</h3>
                <p>Go back to the bucket page.</p>
                <ol>
                    <li>Click the <strong>Permissions</strong> tab.</li>
                    <li>Locate <strong>Block public access</strong>.</li>
                    <li>Click <strong>Edit</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 19: Allow Public Access</h3>
                <p>Uncheck the options that block public access.</p>
                <p>Tick the acknowledgment checkbox.</p>
                <p>Click <strong>Save changes</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Change Object Ownership</h3>
                <p>Scroll down to <strong>Object Ownership</strong>.</p>
                <ol>
                    <li>Click <strong>Edit</strong>.</li>
                    <li>Select <strong>ACLs enabled</strong>.</li>
                    <li>Save changes.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 21: Make Files Public</h3>
                <ol>
                    <li>Go to the <strong>Objects</strong> tab.</li>
                    <li>Select the files you uploaded.</li>
                    <li>Click <strong>Actions</strong>.</li>
                </ol>
                <p>From the dropdown select <strong>Make public using ACL</strong>.</p>
                <p>Confirm the action.</p>
            `
        },
        {
            instruction: `
                <h3>Step 22: Refresh Website</h3>
                <p>Return to the browser tab where the website link was opened.</p>
                <p>Refresh the page.</p>
                <p>Your static website will now load successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — Create CloudFront Distribution</h2>
                <h3>Step 23: Open CloudFront Service</h3>
                <ol>
                    <li>Open a new browser tab.</li>
                    <li>In the AWS search bar type:</li>
                </ol>
            `,
            code: 'CloudFront',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>CloudFront</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 24: Create Distribution</h3>
                <ol>
                    <li>Click <strong>Create Distribution</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 25: Configure Distribution</h3>
                <p>Enter the following details:</p>
                <p><strong>Distribution name:</strong></p>
            `,
            code: 'CIS-O1',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 26: Select Origin</h3>
                <p>For origin source:</p>
                <ol>
                    <li>Click <strong>Browse S3</strong>.</li>
                    <li>Select your S3 bucket.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 27: Continue Configuration</h3>
                <p>Keep the remaining options as default.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 28: Create Distribution</h3>
                <p>Review the configuration.</p>
                <p>Click <strong>Create distribution</strong>.</p>
                <p>CloudFront will begin deploying the distribution.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8 — Access Website using CloudFront</h2>
                <h3>Step 29: Open Distribution</h3>
                <ol>
                    <li>Go to the <strong>Distributions</strong> page.</li>
                    <li>Click the <strong>Distribution ID</strong> you created.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 30: Edit Default Root Object</h3>
                <ol>
                    <li>Click <strong>Edit</strong>.</li>
                    <li>Enter:</li>
                </ol>
            `,
            code: 'index.html',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>Save changes</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 31: Open CloudFront URL</h3>
                <ol>
                    <li>Copy the <strong>CloudFront domain name</strong>.</li>
                    <li>Open a new browser tab.</li>
                    <li>Paste the domain name.</li>
                </ol>
                <p>Press <strong>Enter</strong>.</p>
                <p>Your website will now load using the <strong>CloudFront CDN</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Created an S3 bucket</li>
                    <li>Uploaded website files</li>
                    <li>Enabled static website hosting</li>
                    <li>Hosted the website using S3</li>
                    <li>Configured CloudFront distribution</li>
                    <li>Accessed the website through CloudFront CDN</li>
                </ul>
            `
        }
    ]
};


const skill6 = {
    title: 'Practical 6 — Configure Auto Scaling Group with Elastic Load Balancer',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will create EC2 instances, configure an Elastic Load Balancer, and set up an Auto Scaling Group to automatically maintain the required number of instances.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open <strong>Google Chrome</strong> on your computer.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>In the top right corner click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter the AWS root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter the password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If MFA is enabled:</p>
                <ol>
                    <li>Enter the MFA verification code.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Create First EC2 Instance</h2>
                <h3>Step 3: Open EC2 Dashboard</h3>
                <ol>
                    <li>At the top of the AWS console click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'EC2',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>EC2</strong> from the search results.</li>
                </ol>
                <p>The EC2 dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Launch New Instance</h3>
                <ol>
                    <li>Click <strong>Launch Instance</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 5: Configure Instance Name</h3>
                <p>Enter the instance name:</p>
            `,
            code: 'machines1',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 6: Select Amazon Machine Image</h3>
                <p>Scroll to <strong>Application and OS Images</strong>.</p>
                <p>Click <strong>Browse more AMIs</strong> and select the first Amazon Linux image.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Select Instance Type</h3>
                <p>Choose:</p>
            `,
            code: 't2.micro',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>or</p>
            `,
            code: 't3.micro',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 8: Select Key Pair</h3>
                <p>Under <strong>Key pair (login)</strong> choose the default key pair if available.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Configure Security Group</h3>
                <p>Allow the following ports:</p>
                <p>SSH — Port 22</p>
                <p>HTTP — Port 80</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Add User Data Script</h3>
                <p>Scroll down to <strong>Advanced details</strong>.</p>
                <p>Find the <strong>User data</strong> section.</p>
                <p>Paste the following script:</p>
            `,
            code: '#!/bin/bash\nsudo yum update -y\nsudo yum install -y httpd.x86_64\nsudo service httpd start\nsudo service httpd enable\necho "\nWelcome to AWS class-Machines1\n" | sudo tee /var/www/html/index.html',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <h3>Step 11: Launch Instance</h3>
                <p>Scroll down and click <strong>Launch Instance</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Create Second EC2 Instance</h2>
                <h3>Step 12: Launch Another Instance</h3>
                <p>Repeat the same steps to create another instance.</p>
                <p>Instance name:</p>
            `,
            code: 'machines2',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 13: Add User Data Script for Second Instance</h3>
                <p>In <strong>Advanced details</strong>, paste the following script:</p>
            `,
            code: '#!/bin/bash\nsudo yum update -y\nsudo yum install -y httpd.x86_64\nsudo service httpd start\nsudo service httpd enable\necho "\nWelcome to AWS class-Machines2\n" | sudo tee /var/www/html/index.html',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Click <strong>Launch Instance</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Verify Both Instances</h2>
                <h3>Step 14: Open Instances Page</h3>
                <ol>
                    <li>In the EC2 dashboard click <strong>Instances</strong>.</li>
                </ol>
                <p>You will see both instances:</p>
                <p><code>machines1</code></p>
                <p><code>machines2</code></p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Test Instance Websites</h3>
                <ol>
                    <li>Select <strong>machines1</strong>.</li>
                    <li>Copy the <strong>Public IPv4 Address</strong>.</li>
                    <li>Paste it into the browser.</li>
                </ol>
                <p>You will see:</p>
                <p><strong>Welcome to AWS class-Machines1</strong></p>
                <p>Repeat the same process for <strong>machines2</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Create Load Balancer</h2>
                <h3>Step 16: Open Load Balancers</h3>
                <ol>
                    <li>In the EC2 left menu scroll down.</li>
                    <li>Click <strong>Load Balancers</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 17: Create Load Balancer</h3>
                <p>Click <strong>Create Load Balancer</strong>.</p>
                <p>Select the <strong>first option (Application Load Balancer)</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Configure Load Balancer</h3>
                <p>Enter the name:</p>
            `,
            code: 'LB1',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 19: Select Availability Zones</h3>
                <p>Select all available Availability Zones.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Select Security Group</h3>
                <p>Choose the existing security group such as:</p>
            `,
            code: 'launch-wizard-6',
            codeLanguage: ''
        },
        {
            instruction: `
                <h2>PART 6 — Create Target Group</h2>
                <h3>Step 21: Create Target Group</h3>
                <p>Click <strong>Create target group</strong>.</p>
                <p>Enter the following:</p>
                <p><strong>Target group name:</strong></p>
            `,
            code: 'Group1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Protocol:</strong> HTTP</p>
                <p><strong>Port:</strong> 80</p>
            `
        },
        {
            instruction: `
                <h3>Step 22: Register Targets</h3>
                <p>Select the instances:</p>
                <p><code>machines1</code></p>
                <p><code>machines2</code></p>
                <p>Click <strong>Include as pending below</strong>.</p>
                <p>Click <strong>Register pending targets</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 23: Return to Load Balancer Setup</h3>
                <p>Go back to the Load Balancer creation page.</p>
                <p>Select the target group:</p>
                <p><strong>Group1</strong></p>
                <p>Click <strong>Create Load Balancer</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — Verify Load Balancer</h2>
                <h3>Step 24: Wait for Health Check</h3>
                <ol>
                    <li>Open <strong>Target Groups</strong>.</li>
                    <li>Refresh until the instances show <strong>Healthy</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 25: Access Load Balancer</h3>
                <ol>
                    <li>Go back to <strong>Load Balancers</strong>.</li>
                    <li>Select <strong>LB1</strong>.</li>
                </ol>
                <p>Copy the <strong>DNS name</strong>.</p>
                <p>Paste it in the browser.</p>
                <p>You will see the web page.</p>
                <p>Refreshing the page will switch between machines1 and machines2.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8 — Create Launch Template</h2>
                <h3>Step 26: Create Launch Template</h3>
                <ol>
                    <li>In EC2 left menu click <strong>Launch Templates</strong>.</li>
                    <li>Click <strong>Create Launch Template</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 27: Configure Template</h3>
                <p><strong>Template name:</strong></p>
            `,
            code: 'template1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Select: <strong>Amazon Linux AMI</strong></p>
                <p>Instance type: <code>t2.micro</code></p>
                <p>Security group: <code>launch-wizard-6</code></p>
            `
        },
        {
            instruction: `
                <h3>Step 28: Add User Data Script</h3>
                <p>Paste the following script:</p>
            `,
            code: '#!/bin/bash\nsudo yum update -y\nsudo yum install -y httpd.x86_64\nsudo service httpd start\nsudo service httpd enable\necho "\nWelcome to AWS class-Machines 3&4\n" | sudo tee /var/www/html/index.html',
            codeLanguage: 'bash'
        },
        {
            instruction: `
                <p>Click <strong>Create Launch Template</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9 — Create Auto Scaling Group</h2>
                <h3>Step 29: Create Auto Scaling Group</h3>
                <ol>
                    <li>Go to <strong>Auto Scaling Groups</strong>.</li>
                    <li>Click <strong>Create Auto Scaling Group</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 30: Configure Group</h3>
                <p>Enter the name:</p>
            `,
            code: 'auto-scaling-name',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Select the launch template:</p>
                <p><strong>template1</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 31: Select Availability Zones</h3>
                <p>Select all available Availability Zones.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 32: Attach Load Balancer</h3>
                <p>Choose:</p>
                <p><strong>Attach to an existing load balancer</strong></p>
                <p>Select:</p>
                <p><strong>LB1</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 33: Configure Capacity</h3>
                <p><strong>Desired capacity:</strong> 2</p>
                <p><strong>Minimum capacity:</strong> 2</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 34: Create Auto Scaling Group</h3>
                <p>Continue clicking <strong>Next</strong> until the final page appears.</p>
                <p>Click <strong>Create Auto Scaling Group</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10 — Test Auto Scaling</h2>
                <h3>Step 35: Register New Instances</h3>
                <ol>
                    <li>Go to <strong>Target Groups</strong>.</li>
                    <li>Click <strong>Register targets</strong>.</li>
                    <li>Include new instances as pending.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 36: Verify Load Balancer Again</h3>
                <ol>
                    <li>Copy the Load Balancer DNS.</li>
                    <li>Paste it into the browser.</li>
                </ol>
                <p>Refresh multiple times to see different instance responses.</p>
            `
        },
        {
            instruction: `
                <h2>PART 11 — Clean Up Resources</h2>
                <p>To avoid AWS charges delete the resources.</p>
                <p>Delete in the following order:</p>
                <ol>
                    <li>Auto Scaling Group</li>
                    <li>Load Balancer</li>
                    <li>Target Groups</li>
                    <li>Launch Templates</li>
                    <li>EC2 Instances</li>
                </ol>
            `
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Created EC2 instances</li>
                    <li>Configured an Application Load Balancer</li>
                    <li>Created a Launch Template</li>
                    <li>Configured Auto Scaling Group</li>
                    <li>Verified load balancing across instances</li>
                </ul>
            `
        }
    ]
};

const skill7 = {
    title: 'Practical 7 — Create a Lambda Function Triggered by S3 Object Upload and View Logs in CloudWatch',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will create an S3 bucket, configure a Lambda function that triggers whenever a file is uploaded to the bucket, and observe the execution logs using CloudWatch.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open <strong>Google Chrome</strong> on your laptop.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>In the top right corner click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter the AWS root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter your password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If Multi-Factor Authentication is enabled:</p>
                <ol>
                    <li>Enter the MFA code from your authentication device.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Create an S3 Bucket</h2>
                <h3>Step 3: Open S3 Service</h3>
                <ol>
                    <li>At the top of the AWS console click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'S3',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>From the search results click <strong>S3</strong>.</li>
                </ol>
                <p>The S3 dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Create Bucket</h3>
                <ol>
                    <li>Click <strong>Create bucket</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 5: Configure Bucket Name</h3>
                <p>Enter the bucket name.</p>
                <p>Example:</p>
            `,
            code: 'cisskill7',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>If the name already exists, change it slightly.</p>
                <p>Example:</p>
            `,
            code: 'test_cc990',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 6: Configure Object Ownership</h3>
                <p>Scroll down to <strong>Object Ownership</strong>.</p>
                <p>Select:</p>
                <p><strong>ACLs enabled</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Configure Public Access</h3>
                <p>Scroll to <strong>Block Public Access Settings</strong>.</p>
                <ol>
                    <li>Uncheck <strong>Block all public access</strong>.</li>
                    <li>Tick the <strong>Acknowledgement box</strong> confirming that the bucket will allow public access.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 8: Create the Bucket</h3>
                <p>Scroll to the bottom of the page.</p>
                <p>Click <strong>Create bucket</strong>.</p>
                <p>The bucket will now be created successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Create Lambda Function</h2>
                <h3>Step 9: Open Duplicate AWS Window</h3>
                <ol>
                    <li>Right-click the AWS console tab.</li>
                    <li>Click <strong>Duplicate Tab</strong>.</li>
                </ol>
                <p>This helps you work with two AWS services at the same time.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Open Lambda Service</h3>
                <p>In the duplicated window:</p>
                <ol>
                    <li>Click the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'Lambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>Lambda</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 11: Create Lambda Function</h3>
                <ol>
                    <li>Click <strong>Create function</strong>.</li>
                    <li>Select <strong>Author from scratch</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 12: Configure Function Details</h3>
                <p>Enter the following details.</p>
                <p><strong>Function name:</strong></p>
            `,
            code: 'fun1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Runtime:</strong></p>
            `,
            code: 'Python 3.14',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 13: Configure Execution Role</h3>
                <p>Scroll to <strong>Permissions</strong>.</p>
                <p>Select the third option:</p>
                <p><strong>Create a new role from AWS policy templates</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Create Role</h3>
                <p><strong>Role name:</strong></p>
            `,
            code: 's3readonly',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Under <strong>Policy templates</strong>, search for:</p>
                <p><strong>Amazon S3 object read only permissions</strong></p>
                <p>Select this policy.</p>
            `
        },
        {
            instruction: `
                <h3>Step 15: Create Function</h3>
                <p>Click <strong>Create function</strong>.</p>
                <p>The Lambda function will now be created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Configure S3 Trigger</h2>
                <h3>Step 16: Add Trigger</h3>
                <p>Scroll to the <strong>Function overview</strong> section.</p>
                <p>Click <strong>Add trigger</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 17: Select Trigger Type</h3>
                <p>From the trigger options choose:</p>
                <p><strong>S3</strong></p>
            `
        },
        {
            instruction: `
                <h3>Step 18: Configure S3 Trigger</h3>
                <p>Select the S3 bucket created earlier.</p>
                <p>Tick the <strong>Acknowledgement checkbox</strong>.</p>
                <p>Click <strong>Add</strong>.</p>
                <p>This means whenever a file is uploaded to the bucket, the Lambda function will run.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Modify Lambda Code</h2>
                <h3>Step 19: Edit Lambda Code</h3>
                <p>Scroll down to the <strong>Code</strong> section.</p>
                <p>You will see the default Lambda code.</p>
                <p>Add the following line inside the function to print event information.</p>
            `,
            code: 'print(event)',
            codeLanguage: 'python'
        },
        {
            instruction: `
                <p>Place this line inside the Lambda handler function.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Deploy Code</h3>
                <p>Click the <strong>Deploy</strong> button.</p>
                <p>This saves the changes to the Lambda function.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Upload a File to Trigger Lambda</h2>
                <h3>Step 21: Create a Test File</h3>
                <ol>
                    <li>Open <strong>Notepad</strong> on your computer.</li>
                    <li>Type any text.</li>
                </ol>
                <p>Example:</p>
            `,
            code: 'This is a sample file.',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 22: Save the File</h3>
                <p>Save the file as:</p>
            `,
            code: 'sample.txt',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Save it on the desktop.</p>
            `
        },
        {
            instruction: `
                <h3>Step 23: Upload File to S3</h3>
                <ol>
                    <li>Go back to the S3 bucket page.</li>
                    <li>Click <strong>Upload</strong>.</li>
                    <li>Click <strong>Add files</strong>.</li>
                </ol>
                <p>Select the file:</p>
            `,
            code: 'sample.txt',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Upload</strong>.</p>
                <p>Uploading this file triggers the Lambda function.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — View CloudWatch Logs</h2>
                <h3>Step 24: Open Lambda Monitoring</h3>
                <p>Go back to the <strong>Lambda function page</strong>.</p>
                <p>Click the <strong>Monitor</strong> tab.</p>
            `
        },
        {
            instruction: `
                <h3>Step 25: View CloudWatch Logs</h3>
                <p>Click:</p>
                <p><strong>View CloudWatch logs</strong></p>
                <p>You will be redirected to the CloudWatch service.</p>
            `
        },
        {
            instruction: `
                <h3>Step 26: Open Log Stream</h3>
                <p>Scroll down and select the latest <strong>Log Stream</strong>.</p>
                <p>You will see the event data printed in the logs.</p>
                <p>This confirms that the Lambda function executed successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8 — Update Lambda Code to Read File Content</h2>
                <h3>Step 27: Update Lambda Code</h3>
                <p>Return to the Lambda <strong>Code</strong> section.</p>
                <p>Replace the code with the following:</p>
            `,
            code: 'import json\nimport boto3\n\ndef lambda_handler(event, context):\n\n    s3 = boto3.client("s3")\n\n    bucketname = event["Records"][0]["s3"]["bucket"]["name"]\n    bucketobject = event["Records"][0]["s3"]["object"]["key"]\n\n    print(bucketname)\n    print(bucketobject)\n\n    response = s3.get_object(Bucket=bucketname, Key=bucketobject)\n\n    print(response)\n\n    data = response["Body"].read()\n\n    print(data)',
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 28: Deploy Updated Code</h3>
                <p>Click <strong>Deploy</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9 — Trigger Lambda Again</h2>
                <h3>Step 29: Upload File Again</h3>
                <p>Go back to the S3 bucket.</p>
                <p>Upload the file <strong>sample.txt</strong> again.</p>
            `
        },
        {
            instruction: `
                <h3>Step 30: View Updated Logs</h3>
                <p>Return to the Lambda page.</p>
                <p>Click <strong>Monitor → View CloudWatch logs</strong>.</p>
                <p>Open the latest <strong>Log Stream</strong>.</p>
                <p>You will now see the bucket name, file name, and file contents printed in the logs.</p>
            `
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Created an S3 bucket</li>
                    <li>Created a Lambda function</li>
                    <li>Configured S3 trigger for Lambda</li>
                    <li>Uploaded files to trigger Lambda execution</li>
                    <li>Viewed Lambda logs in CloudWatch</li>
                </ul>
            `
        }
    ]
};

const skill8 = {
    title: 'Practical 8 — Build Serverless CRUD API using Lambda, DynamoDB and API Gateway',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will create an IAM policy and role, configure a DynamoDB database, create a Lambda function, connect it with API Gateway, and test the API using Postman.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open <strong>Google Chrome</strong> on your computer.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>In the top right corner click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter your AWS root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter your password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If MFA is enabled:</p>
                <ol>
                    <li>Enter the MFA verification code.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Create IAM Policy</h2>
                <h3>Step 3: Open IAM Service</h3>
                <ol>
                    <li>Click the search bar at the top of the AWS console.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'IAM',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>IAM</strong>.</li>
                </ol>
                <p>The IAM dashboard will open.</p>
            `
        },
        {
            instruction: `
                <h3>Step 4: Create New Policy</h3>
                <ol>
                    <li>In the left side menu click <strong>Policies</strong>.</li>
                    <li>Click <strong>Create policy</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 5: Use JSON Policy Editor</h3>
                <ol>
                    <li>Select the <strong>JSON</strong> tab.</li>
                    <li>Delete any existing content.</li>
                    <li>Paste the following policy.</li>
                </ol>
            `,
            code: '{\n  "Version": "2012-10-17",\n  "Statement": [\n    {\n      "Action": [\n        "dynamodb:PutItem",\n        "dynamodb:GetItem",\n        "dynamodb:UpdateItem",\n        "dynamodb:DeleteItem",\n        "dynamodb:Scan",\n        "dynamodb:Query"\n      ],\n      "Effect": "Allow",\n      "Resource": "*"\n    },\n    {\n      "Action": [\n        "logs:CreateLogGroup",\n        "logs:CreateLogStream",\n        "logs:PutLogEvents"\n      ],\n      "Effect": "Allow",\n      "Resource": "*"\n    }\n  ]\n}',
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 6: Save the Policy</h3>
                <ol>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter the policy name:</li>
                </ol>
            `,
            code: 'LambdaDynamoPolicy',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>Create policy</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Create IAM Role</h2>
                <h3>Step 7: Create Role</h3>
                <ol>
                    <li>In the left IAM menu click <strong>Roles</strong>.</li>
                    <li>Click <strong>Create role</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 8: Choose Trusted Entity</h3>
                <p>Select:</p>
                <p><strong>AWS Service</strong></p>
                <p>Use case:</p>
                <p><strong>Lambda</strong></p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 9: Attach Policy</h3>
                <p>Search for the policy:</p>
            `,
            code: 'LambdaDynamoPolicy',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Select it.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 10: Configure Role Name</h3>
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
                <h2>PART 4 — Create DynamoDB Table</h2>
                <h3>Step 11: Open DynamoDB</h3>
                <ol>
                    <li>Click the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'DynamoDB',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>DynamoDB</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 12: Create Table</h3>
                <ol>
                    <li>Click <strong>Create table</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 13: Configure Table</h3>
                <p><strong>Table name:</strong></p>
            `,
            code: 'lambda-apigateway',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Partition key:</strong></p>
            `,
            code: 'id',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Type:</strong> String</p>
                <p>Leave all other settings as default.</p>
                <p>Click <strong>Create table</strong>.</p>
                <p>Wait until the table status becomes <strong>Active</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Create Lambda Function</h2>
                <h3>Step 14: Open Lambda</h3>
                <ol>
                    <li>Click the AWS search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'Lambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>Lambda</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 15: Create Function</h3>
                <ol>
                    <li>Click <strong>Create function</strong>.</li>
                    <li>Select <strong>Author from scratch</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 16: Configure Lambda Function</h3>
                <p><strong>Function name:</strong></p>
            `,
            code: 'MyLambdaFunction',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Runtime:</strong></p>
            `,
            code: 'Python 3.x',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 17: Configure Permissions</h3>
                <p>Under <strong>Permissions</strong> select:</p>
                <p><strong>Use existing role</strong></p>
                <p>Select the role:</p>
                <p><strong>LambdaDynamoRole</strong></p>
                <p>Click <strong>Create function</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Add Lambda Code</h2>
                <h3>Step 18: Open Code Editor</h3>
                <p>Scroll down to the <strong>Code</strong> section.</p>
                <p>Delete the existing code.</p>
            `
        },
        {
            instruction: `
                <h3>Step 19: Paste Lambda Code</h3>
                <p>Paste the following code:</p>
            `,
            code: 'import boto3\nimport json\nfrom decimal import Decimal\n\ntable_name = "lambda-apigateway"\ndynamo = boto3.resource(\'dynamodb\').Table(table_name)\n\ndef create(payload):\n    return dynamo.put_item(Item=payload[\'Item\'])\n\ndef read(payload):\n    return dynamo.get_item(Key=payload[\'Key\'])\n\ndef update(payload):\n    return dynamo.update_item(**{\n        k: payload[k] for k in [\n            \'Key\',\n            \'UpdateExpression\',\n            \'ExpressionAttributeNames\',\n            \'ExpressionAttributeValues\'\n        ] if k in payload\n    })\n\ndef delete(payload):\n    return dynamo.delete_item(Key=payload[\'Key\'])\n\ndef echo(payload):\n    return payload\n\noperations = {\n    \'create\': create,\n    \'read\': read,\n    \'update\': update,\n    \'delete\': delete,\n    \'echo\': echo,\n}\n\nclass DecimalEncoder(json.JSONEncoder):\n    def default(self, obj):\n        if isinstance(obj, Decimal):\n            return int(obj)\n        return super(DecimalEncoder, self).default(obj)\n\ndef lambda_handler(event, context):\n\n    if "body" in event:\n        event = json.loads(event["body"])\n\n    operation = event[\'operation\']\n    payload = event[\'payload\']\n\n    if operation in operations:\n        result = operations[operation](payload)\n    else:\n        raise ValueError(f\'Unrecognized operation "{operation}"\')\n\n    return {\n        "statusCode": 200,\n        "body": json.dumps(result, cls=DecimalEncoder)\n    }',
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 20: Deploy Lambda Function</h3>
                <p>Click <strong>Deploy</strong> to save the function.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — Create API Gateway</h2>
                <h3>Step 21: Open API Gateway</h3>
                <ol>
                    <li>Click the AWS search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'API Gateway',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>API Gateway</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 22: Create API</h3>
                <ol>
                    <li>Click <strong>Create API</strong>.</li>
                    <li>Choose: <strong>REST API</strong></li>
                    <li>Click <strong>Build</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 23: Configure API</h3>
                <p><strong>API Name:</strong></p>
            `,
            code: 'LambdaAPI',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create API</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 8 — Create Resource</h2>
                <h3>Step 24: Create Resource</h3>
                <ol>
                    <li>Click <strong>Actions</strong>.</li>
                    <li>Click <strong>Create Resource</strong>.</li>
                </ol>
                <p><strong>Resource name:</strong></p>
            `,
            code: 'items',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Enable CORS.</p>
                <p>Click <strong>Create Resource</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 9 — Create POST Method</h2>
                <h3>Step 25: Add POST Method</h3>
                <ol>
                    <li>Select the resource <strong>/items</strong>.</li>
                    <li>Click <strong>Create Method</strong>.</li>
                    <li>Select <strong>POST</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 26: Configure Integration</h3>
                <p><strong>Integration type:</strong> Lambda Function</p>
                <p><strong>Enable:</strong> Lambda Proxy Integration</p>
                <p><strong>Lambda name:</strong></p>
            `,
            code: 'MyLambdaFunction',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Save</strong>.</p>
                <p>Confirm the permission popup.</p>
            `
        },
        {
            instruction: `
                <h2>PART 10 — Deploy API</h2>
                <h3>Step 27: Deploy API</h3>
                <ol>
                    <li>Click <strong>Actions</strong>.</li>
                    <li>Click <strong>Deploy API</strong>.</li>
                </ol>
                <p><strong>Stage name:</strong></p>
            `,
            code: 'prod',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Deploy</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 28: Copy API Endpoint</h3>
                <p>You will see the <strong>Invoke URL</strong>.</p>
                <p>Example:</p>
            `,
            code: 'https://abc123.execute-api.us-east-1.amazonaws.com/prod',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Final API endpoint:</p>
            `,
            code: 'https://abc123.execute-api.us-east-1.amazonaws.com/prod/items',
            codeLanguage: ''
        },
        {
            instruction: `
                <h2>PART 11 — Test API Using Postman</h2>
                <h3>Step 29: Open Postman</h3>
                <p>Open the Postman application on your computer.</p>
            `
        },
        {
            instruction: `
                <h3>Step 30: Set Headers</h3>
            `,
            code: 'Content-Type: application/json',
            codeLanguage: ''
        },
        {
            instruction: `
                <h3>Step 31: Test Create Operation</h3>
            `,
            code: '{\n  "operation": "create",\n  "payload": {\n    "Item": {\n      "id": "1234ABCD",\n      "number": 5\n    }\n  }\n}',
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 32: Test Read Operation</h3>
            `,
            code: '{\n  "operation": "read",\n  "payload": {\n    "Key": {\n      "id": "1234ABCD"\n    }\n  }\n}',
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 33: Test Update Operation</h3>
            `,
            code: '{\n  "operation": "update",\n  "payload": {\n    "Key": {"id": "1234ABCD"},\n    "UpdateExpression": "SET #n = :v",\n    "ExpressionAttributeNames": {"#n": "number"},\n    "ExpressionAttributeValues": {":v": 10}\n  }\n}',
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 34: Test Delete Operation</h3>
            `,
            code: '{\n  "operation": "delete",\n  "payload": {\n    "Key": {\n      "id": "1234ABCD"\n    }\n  }\n}',
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Created IAM Policy and Role</li>
                    <li>Created DynamoDB table</li>
                    <li>Created Lambda function</li>
                    <li>Connected Lambda with API Gateway</li>
                    <li>Tested CRUD operations using Postman</li>
                </ul>
            `
        }
    ]
};

const skill9 = {
    title: 'Practical 9 — Connect Two Lambda Functions using AWS Step Functions',
    steps: [
        {
            instruction: `
                <h3>Objective</h3>
                <p>In this experiment you will create two Lambda functions and connect them using AWS Step Functions so that they execute sequentially.</p>
            `
        },
        {
            instruction: `
                <h2>PART 1 — Login to AWS Console</h2>
                <h3>Step 1: Open AWS Website</h3>
                <ol>
                    <li>Open <strong>Google Chrome</strong> on your computer.</li>
                    <li>In the browser address bar type:</li>
                </ol>
            `,
            code: 'https://aws.amazon.com',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Press <strong>Enter</strong>.</li>
                </ol>
                <p>The AWS homepage will appear.</p>
                <ol start="4">
                    <li>In the top right corner click <strong>Sign In</strong>.</li>
                    <li>Click <strong>Sign in to Console</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 2: Login using Root User</h3>
                <ol>
                    <li>Select <strong>Root user</strong>.</li>
                    <li>Enter the AWS root email address.</li>
                    <li>Click <strong>Next</strong>.</li>
                    <li>Enter the password.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>If Multi-Factor Authentication is enabled:</p>
                <ol>
                    <li>Enter the MFA verification code.</li>
                    <li>Click <strong>Sign in</strong>.</li>
                </ol>
                <p>You will now see the <strong>AWS Console Home Page</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 2 — Create IAM Role for Step Functions</h2>
                <h3>Step 3: Open IAM Service</h3>
                <ol>
                    <li>At the top of the AWS console click inside the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'IAM',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>IAM</strong> from the search results.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 4: Open Roles Section</h3>
                <ol>
                    <li>In the left menu click <strong>Roles</strong>.</li>
                    <li>Click <strong>Create role</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 5: Select Trusted Entity</h3>
                <p>Choose:</p>
                <p><strong>AWS Service</strong></p>
                <p>Use case:</p>
                <p><strong>Lambda</strong></p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 6: Add Permissions</h3>
                <p>Search for the policy:</p>
            `,
            code: 'AWSLambdaBasicExecutionRole',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Select the policy.</p>
                <p>Click <strong>Next</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 7: Configure Role Name</h3>
                <p>Enter role name:</p>
            `,
            code: 'StepFunctionRole',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Create role</strong>.</p>
                <p>The role is now created successfully.</p>
            `
        },
        {
            instruction: `
                <h2>PART 3 — Create First Lambda Function</h2>
                <h3>Step 8: Open Lambda Service</h3>
                <p>Open a new browser tab or duplicate the AWS tab.</p>
                <p>In the new tab:</p>
                <ol>
                    <li>Click the search bar.</li>
                    <li>Type:</li>
                </ol>
            `,
            code: 'Lambda',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>Lambda</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 9: Create Lambda Function</h3>
                <ol>
                    <li>Click <strong>Create function</strong>.</li>
                    <li>Select <strong>Author from scratch</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 10: Configure Lambda Function</h3>
                <p><strong>Function name:</strong></p>
            `,
            code: 'Fun1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Runtime:</strong></p>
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
                <h3>Step 11: Add Code for Lambda Function</h3>
                <p>Scroll down to the <strong>Code</strong> section.</p>
                <p>Delete the default code.</p>
                <p>Paste the following code:</p>
            `,
            code: 'import json\n\ndef lambda_handler(event, context):\n    print("Lambda 1 received:", event)\n\n    result = {\n        "message": "Hello from Lambda 1",\n        "value": event.get("value", 0) + 10\n    }\n\n    return result',
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 12: Deploy Lambda Function</h3>
                <p>Click <strong>Deploy</strong>.</p>
                <p>This saves the Lambda function code.</p>
            `
        },
        {
            instruction: `
                <h2>PART 4 — Create Second Lambda Function</h2>
                <h3>Step 13: Create Another Lambda</h3>
                <p>Return to the Lambda <strong>Functions</strong> page.</p>
                <p>Click <strong>Create function</strong> again.</p>
            `
        },
        {
            instruction: `
                <h3>Step 14: Configure Second Lambda</h3>
                <p><strong>Function name:</strong></p>
            `,
            code: 'Fun2',
            codeLanguage: ''
        },
        {
            instruction: `
                <p><strong>Runtime:</strong></p>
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
                <h3>Step 15: Add Code for Second Lambda</h3>
                <p>Scroll down to the code editor.</p>
                <p>Delete the default code.</p>
                <p>Paste the following code:</p>
            `,
            code: 'import json\n\ndef lambda_handler(event, context):\n    print("Lambda 2 received:", event)\n\n    final_result = {\n        "final_message": "Processed by Lambda 2",\n        "final_value": event["value"] * 2\n    }\n\n    return final_result',
            codeLanguage: 'python'
        },
        {
            instruction: `
                <h3>Step 16: Deploy Second Lambda</h3>
                <p>Click <strong>Deploy</strong>.</p>
                <p>Both Lambda functions are now created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 5 — Create Step Function Workflow</h2>
                <h3>Step 17: Open Step Functions Service</h3>
                <ol>
                    <li>Open a new browser tab.</li>
                    <li>In the AWS search bar type:</li>
                </ol>
            `,
            code: 'Step Functions',
            codeLanguage: ''
        },
        {
            instruction: `
                <ol start="3">
                    <li>Click <strong>Step Functions</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 18: Create State Machine</h3>
                <ol>
                    <li>Click <strong>Get Started</strong>.</li>
                    <li>Select <strong>Create your own workflow</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 19: Configure State Machine</h3>
                <p>Enter the name:</p>
            `,
            code: 'S1',
            codeLanguage: ''
        },
        {
            instruction: `
                <p>Click <strong>Continue</strong>.</p>
            `
        },
        {
            instruction: `
                <h3>Step 20: Open Workflow Code Editor</h3>
                <p>You will see a JSON code editor.</p>
                <p>Delete the existing code.</p>
                <p>Paste the following code:</p>
            `,
            code: '{\n  "Comment": "Two Lambda Sequential Execution",\n  "StartAt": "Fun1",\n  "States": {\n    "Fun1": {\n      "Type": "Task",\n      "Resource": "arn:aws:lambda:us-east-1:ACCOUNT_ID:function:Fun1",\n      "Next": "Fun2"\n    },\n    "Fun2": {\n      "Type": "Task",\n      "Resource": "arn:aws:lambda:us-east-1:ACCOUNT_ID:function:Fun2",\n      "End": true\n    }\n  }\n}',
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 21: Replace Account ID</h3>
                <p>You must replace <strong>ACCOUNT_ID</strong> with your AWS account ID.</p>
                <p>To find your account ID:</p>
                <ol>
                    <li>Click your profile name in the top right corner of the AWS console.</li>
                    <li>Copy the <strong>Account ID</strong>.</li>
                </ol>
                <p>Replace <strong>ACCOUNT_ID</strong> in the Step Function code with your actual account ID.</p>
            `
        },
        {
            instruction: `
                <h3>Step 22: Create State Machine</h3>
                <p>After updating the code click:</p>
                <p><strong>Create</strong></p>
                <p>Then click <strong>Confirm</strong>.</p>
                <p>Your Step Function state machine will be created.</p>
            `
        },
        {
            instruction: `
                <h2>PART 6 — Execute the Workflow</h2>
                <h3>Step 23: Start Execution</h3>
                <ol>
                    <li>Click <strong>Start Execution</strong>.</li>
                </ol>
            `
        },
        {
            instruction: `
                <h3>Step 24: Provide Input</h3>
                <p>Paste the following JSON input:</p>
            `,
            code: '{\n  "value": 5\n}',
            codeLanguage: 'json'
        },
        {
            instruction: `
                <h3>Step 25: Start Execution</h3>
                <p>Click <strong>Start Execution</strong>.</p>
            `
        },
        {
            instruction: `
                <h2>PART 7 — View Output</h2>
                <p>The Step Function will run both Lambda functions sequentially.</p>
                <p>Execution flow:</p>
                <p><strong>Fun1 → Fun2</strong></p>
                <p>Lambda 1 will add 10 to the value.</p>
                <p>Lambda 2 will multiply the value by 2.</p>
                <p>Example output:</p>
                <ul>
                    <li>Input value = 5</li>
                    <li>After Lambda1 = 15</li>
                    <li>After Lambda2 = 30</li>
                </ul>
                <p>You will see the final result displayed in the execution output.</p>
            `
        },
        {
            instruction: `
                <h2>Result</h2>
                <p>You have successfully:</p>
                <ul>
                    <li>Created two Lambda functions</li>
                    <li>Created a Step Function workflow</li>
                    <li>Connected both Lambda functions</li>
                    <li>Executed the workflow with input data</li>
                    <li>Observed the output after sequential execution</li>
                </ul>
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
                html += `<div class="nav-search-result-title">Practical ${result.skillNum}: ${result.title}</div>`;
                
                if (result.snippet) {
                    html += `<div class="nav-search-result-snippet">${result.snippet}</div>`;
                } else if (result.code) {
                    html += `<div class="nav-search-result-code">${result.code}</div>`;
                } else if (result.match === 'title') {
                    html += `<div class="nav-search-result-meta">Matches practical title</div>`;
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
        breadcrumbCurrent.textContent = `Practical ${skillNumber}`;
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
