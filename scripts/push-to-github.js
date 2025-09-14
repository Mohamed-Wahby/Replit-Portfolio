import { Octokit } from '@octokit/rest'
import fs from 'fs'
import path from 'path'

let connectionSettings;

async function getAccessToken() {
  if (connectionSettings && connectionSettings.settings.expires_at && new Date(connectionSettings.settings.expires_at).getTime() > Date.now()) {
    return connectionSettings.settings.access_token;
  }
  
  const hostname = process.env.REPLIT_CONNECTORS_HOSTNAME
  const xReplitToken = process.env.REPL_IDENTITY 
    ? 'repl ' + process.env.REPL_IDENTITY 
    : process.env.WEB_REPL_RENEWAL 
    ? 'depl ' + process.env.WEB_REPL_RENEWAL 
    : null;

  if (!xReplitToken) {
    throw new Error('X_REPLIT_TOKEN not found for repl/depl');
  }

  connectionSettings = await fetch(
    'https://' + hostname + '/api/v2/connection?include_secrets=true&connector_names=github',
    {
      headers: {
        'Accept': 'application/json',
        'X_REPLIT_TOKEN': xReplitToken
      }
    }
  ).then(res => res.json()).then(data => data.items?.[0]);

  const accessToken = connectionSettings?.settings?.access_token || connectionSettings.settings?.oauth?.credentials?.access_token;

  if (!connectionSettings || !accessToken) {
    throw new Error('GitHub not connected');
  }
  return accessToken;
}

export async function getUncachableGitHubClient() {
  const accessToken = await getAccessToken();
  return new Octokit({ auth: accessToken });
}

async function createRepository() {
  try {
    const octokit = await getUncachableGitHubClient();
    
    console.log('Creating repository: Replit-Portfolio');
    
    const repo = await octokit.rest.repos.createForAuthenticatedUser({
      name: 'Replit-Portfolio',
      description: 'Mohamed Wahby - Professional Portfolio Website built with React and TypeScript',
      private: false,
      auto_init: false
    });
    
    console.log(`Repository created successfully: ${repo.data.html_url}`);
    console.log(`Clone URL: ${repo.data.clone_url}`);
    
    return repo.data;
  } catch (error) {
    if (error.status === 422) {
      console.log('Repository already exists, that\'s fine!');
      const octokit = await getUncachableGitHubClient();
      const repo = await octokit.rest.repos.get({
        owner: 'Mohamed-Wahby',
        repo: 'Replit-Portfolio'
      });
      return repo.data;
    } else {
      console.error('Error creating repository:', error.message);
      throw error;
    }
  }
}

// Run the script
createRepository().then(() => {
  console.log('Repository setup complete!');
}).catch(error => {
  console.error('Failed to setup repository:', error);
});