
pipeline {
    agent any

    stages {
        stage('Checkout') {
            steps {
                echo 'Checking out source code'
                checkout scm
            }
        }

	stage('Registry Login') {
    steps {
        withCredentials([usernamePassword(
            credentialsId: 'dockerhub-creds',
            usernameVariable: 'DOCKER_USER',
            passwordVariable: 'DOCKER_PASS'
        )]) {
            sh '''
                docker logout || true
                echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
            '''
        }
    }
}

        stage('Build') {
            steps {
                echo 'Building Docker images'
                sh 'docker compose build'
            }
        }

        stage('Test') {
            steps {
                echo 'Running automated tests'
                sh 'docker run --rm -v "$WORKSPACE/backend:/src:ro" -w /tmp node:22-alpine sh -c "cp -R /src /tmp/backend && cd /tmp/backend && npm ci && npm test"'
            }
        }

        stage('Package') {
            steps {
                echo 'Tagging Docker images'
                sh '''
                    docker tag docker-week4-backend:1.0 shubhmohare/week4-backend:1.0
                    docker tag docker-week4-web:1.0 shubhmohare/week4-web:1.0
                '''
            }
        }

        stage('Push') {
            steps {
                withCredentials([usernamePassword(
                    credentialsId: 'dockerhub-creds',
                    usernameVariable: 'DOCKER_USER',
                    passwordVariable: 'DOCKER_PASS'
                )]) {
                    sh '''
                        echo "$DOCKER_PASS" | docker login -u "$DOCKER_USER" --password-stdin
                        docker push shubhmohare/week4-backend:1.0
                        docker push shubhmohare/week4-web:1.0
                    '''
                }
            }
        }
    }
}

