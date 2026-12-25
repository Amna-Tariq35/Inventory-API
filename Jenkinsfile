
pipeline {
    agent any

    stages {
        stage('Install Dependencies') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t inventory-api:latest .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh 'docker rm -f inventory-container || true'
                sh 'docker run -d --restart unless-stopped --name inventory-container -p 3000:3000 inventory-api:latest'
            }
        }
    }
}
