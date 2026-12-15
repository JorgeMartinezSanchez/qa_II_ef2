pipeline {
    agent any

    tools {
        nodejs 'NodeJS'
    }

    stages {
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
                browserstack(credentialsId: 'browserstack-credentials') {
                    sh 'npx wdio run wdio.conf.js'
                }
            }
        }
    }

    post {
        always {
            script {
                try {
                    allure includeProperties: false, results: [[path: 'allure-results']]
                } catch (err) {
                    echo "No se pudo generar Allure: ${err.getMessage()}"
                }
            }
        }
    }
}