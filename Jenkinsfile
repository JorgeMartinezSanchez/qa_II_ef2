pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    environment {
        // Credenciales guardadas en Jenkins (no las escribas en el código)
        BROWSERSTACK_USER = credentials('browserstack-user')
        BROWSERSTACK_KEY  = credentials('browserstack-key')
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Instalar dependencias') {
            steps {
                sh 'npm ci'
            }
        }

        stage('Limpiar resultados') {
            steps {
                sh 'npm run clean:allure'
            }
        }

        stage('Ejecutar pruebas') {
            steps {
                sh 'npx wdio run wdio.conf.js'
            }
        }
    }

    post {
        always {
            allure includeProperties: false, results: [[path: 'allure-results']]
            archiveArtifacts artifacts: 'allure-results/**', allowEmptyArchive: true
        }
        success { echo 'Pipeline exitoso' }
        failure { echo 'Pipeline fallido' }
    }
}