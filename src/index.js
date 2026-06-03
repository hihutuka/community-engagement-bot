const core = require('@actions/core');
const github = require('@actions/github');

async function run() {
  try {
    const token = core.getInput('github-token');
    const octokit = github.getOctokit(token);
    
    core.info('Checking community engagement...');
    // ここにFAQマッチャーやレポート生成ロジックを追加
    core.info('Check complete!');
  } catch (error) {
    core.setFailed(error.message);
  }
}

run();
