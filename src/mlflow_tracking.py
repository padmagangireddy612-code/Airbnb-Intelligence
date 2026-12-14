
import mlflow


def start_experiment(experiment_name):
    """Set the MLflow experiment."""
    mlflow.set_experiment(experiment_name)


def log_model_metrics(model_name, parameters, metrics):
    """Log model parameters and evaluation metrics."""
    with mlflow.start_run(run_name=model_name):
        mlflow.log_params(parameters)
        mlflow.log_metrics(metrics)
        mlflow.set_tag("model_name", model_name)
