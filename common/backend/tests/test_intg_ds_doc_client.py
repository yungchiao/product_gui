import json
import logging
import os
from unittest import mock

import pytest

from api.clients import Doc, DocApiClient, DocFileNameBuilder, create_client
from api.datastudio import DataStudioUserDoc, DocContent, get_selected_namespace_or_default
from api.datastudio import DataStudioDocClient


@pytest.fixture
def intg_host1(app, caplog):
    yield "http://data-studio-api-server-kubeflow.apps-crc.testing"


@pytest.fixture
def intg_ns1(app):
    yield "demo"


@pytest.fixture
def intg_product_name1(app):
    yield "aml"


@pytest.fixture
def valid_doc_client(monkeypatch, intg_host1, intg_ns1, intg_product_name1):
    # monkeypatch.setenv("DOC_API_HOST", intg_host1)
    # monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    # monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    client = create_client({
        "host": intg_host1,
        "product_name": intg_product_name1,
        "namespace": intg_ns1
    })
    client.timeout = 5
    yield client


@pytest.fixture
def valid_ds_doc_client(monkeypatch, intg_host1, intg_ns1, intg_product_name1,
                        caplog):
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    from api.datastudio import create_client as create_client_ds
    client = create_client_ds({
        "host": os.getenv("DOC_API_HOST"),
        "product_name": os.getenv("DOC_API_PRODUCT_NAME"),
        "namespace": get_selected_namespace_or_default()
    })
    client.timeout = 2
    yield client


@pytest.fixture
def json_pod_defaults_without_user_doc_yet():
    j = r"""
{
  "apiVersion": "kubeflow.org/v1alpha1",
  "items": [
    {
      "apiVersion": "kubeflow.org/v1alpha1",
      "kind": "PodDefault",
      "metadata": {
        "annotations": {
          "kubectl.kubernetes.io/last-applied-configuration": "{\"apiVersion\":\"kubeflow.org/v1alpha1\",\"kind\":\"PodDefault\",\"metadata\":{\"annotations\":{},\"name\":\"access-ml-pipeline\",\"namespace\":\"demo\"},\"spec\":{\"desc\":\"Add kubeflow pipeline access token\",\"env\":[{\"name\":\"KF_PIPELINES_SA_TOKEN_PATH\",\"value\":\"/var/run/secrets/kubeflow/pipelines/token\"}],\"selector\":{\"matchLabels\":{\"access-ml-pipeline\":\"true\"}},\"volumeMounts\":[{\"mountPath\":\"/var/run/secrets/kubeflow/pipelines\",\"name\":\"volume-kf-pipeline-token\",\"readOnly\":true}],\"volumes\":[{\"name\":\"volume-kf-pipeline-token\",\"projected\":{\"sources\":[{\"serviceAccountToken\":{\"audience\":\"pipelines.kubeflow.org\",\"expirationSeconds\":7200,\"path\":\"token\"}}]}}]}}\n"
        },
        "creationTimestamp": "2023-09-08T06:49:37Z",
        "generation": 1,
        "managedFields": [
          {
            "apiVersion": "kubeflow.org/v1alpha1",
            "fieldsType": "FieldsV1",
            "fieldsV1": {
              "f:metadata": {
                "f:annotations": {
                  ".": {},
                  "f:kubectl.kubernetes.io/last-applied-configuration": {}
                }
              },
              "f:spec": {
                ".": {},
                "f:desc": {},
                "f:env": {},
                "f:selector": {
                  ".": {},
                  "f:matchLabels": {
                    ".": {},
                    "f:access-ml-pipeline": {}
                  }
                },
                "f:volumeMounts": {},
                "f:volumes": {}
              }
            },
            "manager": "kubectl-client-side-apply",
            "operation": "Update",
            "time": "2023-09-08T06:49:37Z"
          }
        ],
        "name": "access-ml-pipeline",
        "namespace": "demo",
        "resourceVersion": "305761",
        "uid": "f43758a5-a817-4a86-afe1-3b730ffd2537"
      },
      "spec": {
        "desc": "Add kubeflow pipeline access token",
        "env": [
          {
            "name": "KF_PIPELINES_SA_TOKEN_PATH",
            "value": "/var/run/secrets/kubeflow/pipelines/token"
          }
        ],
        "selector": {
          "matchLabels": {
            "access-ml-pipeline": "true"
          }
        },
        "volumeMounts": [
          {
            "mountPath": "/var/run/secrets/kubeflow/pipelines",
            "name": "volume-kf-pipeline-token",
            "readOnly": true
          }
        ],
        "volumes": [
          {
            "name": "volume-kf-pipeline-token",
            "projected": {
              "sources": [
                {
                  "serviceAccountToken": {
                    "audience": "pipelines.kubeflow.org",
                    "expirationSeconds": 7200,
                    "path": "token"
                  }
                }
              ]
            }
          }
        ]
      }
    }
  ],
  "kind": "PodDefaultList",
  "metadata": {
    "continue": "",
    "resourceVersion": "992210"
  }
}
"""
    yield json.loads(j)


@pytest.fixture
def json_config_map_without_user_doc_yet():
    j = r"""
{
  "api_version": "v1",
  "items": [
    {
      "api_version": null,
      "binary_data": null,
      "data": {
        "root-cert.pem": "-----BEGIN CERTIFICATE-----\nMIIC/DCCAeSgAwIBAgIQBZt5676ntS+5IDrhHSwJgDANBgkqhkiG9w0BAQsFADAY\nMRYwFAYDVQQKEw1jbHVzdGVyLmxvY2FsMB4XDTIzMDkwNzA5Mzk0OFoXDTMzMDkw\nNDA5Mzk0OFowGDEWMBQGA1UEChMNY2x1c3Rlci5sb2NhbDCCASIwDQYJKoZIhvcN\nAQEBBQADggEPADCCAQoCggEBAMtRiP5wpHu1h2VX2bxPzxbtloxmjRc07//xCYLl\nWblCDHlbQsvdQ3kUbJPedzITW4pK0gqY/zjpEHTEO5gkhneMCGPY9NEeBs2CEooU\nK400vNRClf6xYArvJS5lyAeWtGIo+pbYAlWMxMv6OT+RbjyZsfRlzmKaW3AShrgn\np5IzeZYBps02ddB8l+H1uUQjf2w54UGbZsqCqJnYo+5nn/beS2doeTIk5u+blSyt\nYxZt6SZfiOgfVNRCREBOsQVcO8yoD2ieh/dzfcJi4VJEiLq6sGn4H+NG9Z6YyXbW\nFcf36Ipjb7K7PF39svmTTrdiojwbN1vLm9SYPEUTKgSW1kkCAwEAAaNCMEAwDgYD\nVR0PAQH/BAQDAgIEMA8GA1UdEwEB/wQFMAMBAf8wHQYDVR0OBBYEFL+/4a6zrzWG\n3wLbWN5q/QreNxfxMA0GCSqGSIb3DQEBCwUAA4IBAQCwQsDKseveMiLckaowyAuI\nA/w3hBxyGeA+XX6jVkQjwOVkPVS1BpmqWM6S4C48Ial0wUjJMo15a2Ss4v09FeNI\nYMtGO+rLJI75tfnPOseqoMcA286oF9oAM5dCB4GlG340O65XDQJsjb1te/TQSDV5\nJkvUS1K43RnFqTHvEHeXzVpCBdMYv80XQmseoY9WtDSwym+VHGH5uQ1rEUPHPBLT\nW2MlEJ94WnqvLdyNhABaFOfXzpQ9FlP+NJDiQyq9Wq+3VFHZAui8BDbuaRfgMl4N\ngEa/4o10I6ipR/tKi25koRQU2TCHAZL/+OWCOW4P2lMy20LViXdOuOUUTTPVBHYZ\n-----END CERTIFICATE-----\n"
      },
      "immutable": null,
      "kind": null,
      "metadata": {
        "annotations": null,
        "creation_timestamp": "2023-09-07T09:53:35+00:00",
        "deletion_grace_period_seconds": null,
        "deletion_timestamp": null,
        "finalizers": null,
        "generate_name": null,
        "generation": null,
        "labels": {
          "istio.io/config": "true"
        },
        "managed_fields": [
          {
            "api_version": "v1",
            "fields_type": "FieldsV1",
            "fields_v1": {
              "f:data": {
                ".": {},
                "f:root-cert.pem": {}
              },
              "f:metadata": {
                "f:labels": {
                  ".": {},
                  "f:istio.io/config": {}
                }
              }
            },
            "manager": "pilot-discovery",
            "operation": "Update",
            "subresource": null,
            "time": "2023-09-07T09:53:35+00:00"
          }
        ],
        "name": "istio-ca-root-cert",
        "namespace": "demo",
        "owner_references": null,
        "resource_version": "76606",
        "self_link": null,
        "uid": "5fa4a274-31eb-4aac-947b-a9641b5414f7"
      }
    },
    {
      "api_version": null,
      "binary_data": null,
      "data": {
        "ca.crt": "-----BEGIN CERTIFICATE-----\nMIIDMjCCAhqgAwIBAgIISM+N6UP67lQwDQYJKoZIhvcNAQELBQAwNzESMBAGA1UE\nCxMJb3BlbnNoaWZ0MSEwHwYDVQQDExhrdWJlLWFwaXNlcnZlci1sYi1zaWduZXIw\nHhcNMjMwMjI4MDkzNTIxWhcNMzMwMjI1MDkzNTIxWjA3MRIwEAYDVQQLEwlvcGVu\nc2hpZnQxITAfBgNVBAMTGGt1YmUtYXBpc2VydmVyLWxiLXNpZ25lcjCCASIwDQYJ\nKoZIhvcNAQEBBQADggEPADCCAQoCggEBALacNjJ90Nb1rebQc/7f/jYXuUVGKRBE\nCeKwfGd7/G3SRKqKydxCSQJGlljkzcNZPBS+Kx8XR3PiUBKCZzE5Elc/+1yzarBi\n9e0z39cD66CkiKEg2JMJsgdjuhJFutIro/MnUeXca2L3x/xAbJjLFgPXLo5M6Ikj\nybsCAus/SsoIOJRBhuMOKq6Y+tnE8O6wSrByQu/jv474SPEMVqi6POViaDFOk1pW\nnh6HN/DNrgDRLzdLLucEsqYLjd5M0jpWHUYHs2ZiKh3weqAbS9oF9FmcMTCIBHpj\nIWNy75wTpVaz0qMg6dE28v6v9SDtD60NfGmnap2AzzQ6WbsJLeT0d0ECAwEAAaNC\nMEAwDgYDVR0PAQH/BAQDAgKkMA8GA1UdEwEB/wQFMAMBAf8wHQYDVR0OBBYEFBL8\nj1dAgHKDMgG1M/OFUMYPop3dMA0GCSqGSIb3DQEBCwUAA4IBAQBWfGq/1ajdv+QS\nv1DERY+nYLnm/szCKH6Bu8RtJrO1eoMS1SczaxexF1aKbyznyJ2W8+OxIZayeKS5\nikY5jysBWOJM/VK5hKNkVWCu4DxkfAV4fl0TU6/UnoDUVrtzRIKTiESdo7Fq9k1A\nHTkkUlSCGiUV0TGWYYWAbzqauY/oyGUMxGjtzywURJzgm1jxSFe2Qa3DR++Ll/sC\nCql3yDTNjBleHCmVWD9K9WyeenOUp8kPmyx0bA19m3fLSmKuYnhP1768+LKeqqK0\nlalqcCeNvaz+ulwEX+2K8aYIYs2pNqBiGujv1Qvhk62ubjQ1JIHoxNwkxVRQ+Njg\nB+4ge3F/\n-----END CERTIFICATE-----\n-----BEGIN CERTIFICATE-----\nMIIDQDCCAiigAwIBAgIIcpkIfQkW8akwDQYJKoZIhvcNAQELBQAwPjESMBAGA1UE\nCxMJb3BlbnNoaWZ0MSgwJgYDVQQDEx9rdWJlLWFwaXNlcnZlci1sb2NhbGhvc3Qt\nc2lnbmVyMB4XDTIzMDIyODA5MzUyMFoXDTMzMDIyNTA5MzUyMFowPjESMBAGA1UE\nCxMJb3BlbnNoaWZ0MSgwJgYDVQQDEx9rdWJlLWFwaXNlcnZlci1sb2NhbGhvc3Qt\nc2lnbmVyMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAmFLMTstCFlC5\nnHqyujLbCQwvYE6lu60WaoYdjFit7fBsGqa0ErnjJZ5FMfqKhqqz8MZZ18w8leDG\nDHjwCRUaNbjk+64G9y8LBET0AHOUyhABNiwHIbBAiwORauGBkkHKlr5eB3WBD8ct\nwfDFdyWrL/O66nmgyYJcjOt3SaGj3jnnxIXxmslSrL5kpyALj8qXZbolUKTkMEQp\nr8QjJfbs550b6nv972wXt9eQn1xRR71ETpd27n3PlHZGR4/3PrOrUpQkQSFOBWNX\nX7a49xlxuhHMCSLxXzsUvZoEUUbv5Q4IYIzuZ/dr/FllJKydG6PVq3FpkvfJbBRh\nntK2zKn+kQIDAQABo0IwQDAOBgNVHQ8BAf8EBAMCAqQwDwYDVR0TAQH/BAUwAwEB\n/zAdBgNVHQ4EFgQUC5+4gxHQ/ABbwcyPnQsE8a0W/CgwDQYJKoZIhvcNAQELBQAD\nggEBACJTQKSGH/ibWxCt0VsGgRXIz5s7LUjjPv6Hv+dDUNMPNrDSB/CrCfmw34wB\nBXrK24ccUsoP1SaMDzStGwwzA1ECr1IZwjnF5uB3yvqfvz3W+WE7Fpfyaqo5WasJ\nphZxXofiHyFG4Jrr51+8Sl681kcI3N49tPVO8uk7VxNSjDIGCki7cxg1GRmQGvzA\nWnrOodgztTaCaXhmk4MMn3GWNh+BA3SOYUiSoaWeNOPDnnNvUjCYN4vBo2RGNY0U\n0Wy7WzTJ0Lvy5LL1uJT2N6vSo6KH9/5g42UMcaexYUyhtdPtlvOycEEAYLZHXR7L\ngQjWR3zlm5KzrdUxqz11henhf9A=\n-----END CERTIFICATE-----\n-----BEGIN CERTIFICATE-----\nMIIDTDCCAjSgAwIBAgIIKYNjq8YCq1wwDQYJKoZIhvcNAQELBQAwRDESMBAGA1UE\nCxMJb3BlbnNoaWZ0MS4wLAYDVQQDEyVrdWJlLWFwaXNlcnZlci1zZXJ2aWNlLW5l\ndHdvcmstc2lnbmVyMB4XDTIzMDIyODA5MzUyMVoXDTMzMDIyNTA5MzUyMVowRDES\nMBAGA1UECxMJb3BlbnNoaWZ0MS4wLAYDVQQDEyVrdWJlLWFwaXNlcnZlci1zZXJ2\naWNlLW5ldHdvcmstc2lnbmVyMIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKC\nAQEA6a63Y7sJKXRWT9LLBUPvkqVXzERdLbIf+9qfn1T27c2bocK/s/FPFDLuhWAn\nPik+87lNF3bgpvKcsJMwG00Wh9CQxBW9CKBBg2rbOxyainhqIrjA/GaS8bTgaqMi\nIyQLD7AUbrJ0hFhrgktKUMxCXCtAyESnD3snS9ywM6jiSzjTn76SLgNN+yOWtvxG\nS1zX6MGf9vQ5wgswVXkOWB2YYu27z98B+m++N8mwmUCgykMc1F8nyMKtvpqqZxuR\nJhaxHFhHnTkpE9x3E4hqbWbNnPfkBDrPA3443Pt7mwssXfElZc92EyrwamGSfx5X\nT4gA8Pq23+kR793T8TeQu6VS2wIDAQABo0IwQDAOBgNVHQ8BAf8EBAMCAqQwDwYD\nVR0TAQH/BAUwAwEB/zAdBgNVHQ4EFgQUM1FKI1bPwlddoM7C69GkGRR7mBUwDQYJ\nKoZIhvcNAQELBQADggEBAH7ZHeS6wIth+4JcfJjwXitttbu2cXByH0NHldbL14RT\nMSlk2849dijZQC4dYcWj+mVTJML8cVgOvXQ6I5YWbnF1MKbFGiQmSBfKpXCDbO10\nNSJvOIHXMuSLGz0G6F6vzHGo1zb73gOfFJpRGd+/SaWxvW83WSD7H4wnWUoYJfkx\n8IP5VKbZfnTaO+EV1YLWRyiENO4qTSZBwiEDxfE8OIuSzNR2ma+MlpeiD3ezY6p0\nddOdWviNhKRd5PKc6mr4mMhuiLyDCG8O7Y7hbpWr9M0JWCmtufPe5sYNvWT++6EL\nZ2HJzZ0UVa6pq7V+lulZ5iIpRCNpml2W6QM1ttaouiE=\n-----END CERTIFICATE-----\n-----BEGIN CERTIFICATE-----\nMIIDlzCCAn+gAwIBAgIILFRjK2y96LswDQYJKoZIhvcNAQELBQAwWTFXMFUGA1UE\nAwxOb3BlbnNoaWZ0LWt1YmUtYXBpc2VydmVyLW9wZXJhdG9yX2xvY2FsaG9zdC1y\nZWNvdmVyeS1zZXJ2aW5nLXNpZ25lckAxNjc3NTc3NzQ5MB4XDTIzMDIyODA5NDkw\nOFoXDTMzMDIyNTA5NDkwOVowWTFXMFUGA1UEAwxOb3BlbnNoaWZ0LWt1YmUtYXBp\nc2VydmVyLW9wZXJhdG9yX2xvY2FsaG9zdC1yZWNvdmVyeS1zZXJ2aW5nLXNpZ25l\nckAxNjc3NTc3NzQ5MIIBIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEAzZbG\nFtjFnw0yBdXBzHnpnJr4JglZm9NCaIdtLd5mQOaHACIgMcq+pptMbSJ2phcj5Tha\nLh2yGi08hqhnJs/JO6OmpaoKOiyuzmczqC6Ms9NhMX1bXCyyqb5XKBD86ERBfLnj\nE3qVwRZRVxUyO9wAkO1ywv8sAiCY4e5wFP3LEMAvtoU7jOeGonzy/aiq1WniuhtJ\n4+AWdstt5gNcUUgvMxCVAXdckM4R2+u+p+ODkW6nYQSZzGL12jsM5u1C4X2HeuCS\nuJnfc0TMpyc1kU07XfVEPPqsnwqQYfsSiYxQNfv9251YRB7KBHeeYRvFx49qWehc\ngWGhIhDfP8syeLodKwIDAQABo2MwYTAOBgNVHQ8BAf8EBAMCAqQwDwYDVR0TAQH/\nBAUwAwEB/zAdBgNVHQ4EFgQUGr7HRhAYHvCAv8VHCCZpMRmO8sMwHwYDVR0jBBgw\nFoAUGr7HRhAYHvCAv8VHCCZpMRmO8sMwDQYJKoZIhvcNAQELBQADggEBAAjOOPTY\nM7oFyKuT/Ajd2xumQGmRLHnCbcpVYPxeOfKQ5meK5l6PLML5TI6ZaKI5U86socMU\nqIs0K+e3QIm9d09VOacxY9qPbejpI7mozY2KG5sa7lgDXHBcCEOPrMCGXf7SGesM\nxtiP0wpUv5V8gNXv8LgOYYVAd3Nz4MBqgq4mxvvDxvGGUM88RaXUi4fn2DxxjPUI\nwqTwD1/vWE5kwZ6bR7aofIC02fRcw0zWiu0wEGU+chuiQVosQ+wA2kxhA2zO5o/V\nOIVccIq7DIcXID4FWoGBq9tkjBtFlX1EeBqUX5BUa59rRxRO7IMAxhbxFkJ9dXxA\nEaol0uzqZe5msOE=\n-----END CERTIFICATE-----\n-----BEGIN CERTIFICATE-----\nMIIDWzCCAkOgAwIBAgIIHhzIp4bMi0MwDQYJKoZIhvcNAQELBQAwJjEkMCIGA1UE\nAwwbaW5ncmVzcy1vcGVyYXRvckAxNjc3NTc3ODIyMB4XDTIzMDIyODA5NTAyM1oX\nDTI1MDIyNzA5NTAyNFowHTEbMBkGA1UEAwwSKi5hcHBzLWNyYy50ZXN0aW5nMIIB\nIjANBgkqhkiG9w0BAQEFAAOCAQ8AMIIBCgKCAQEArYAkg7w3+SuCWCS1eiOWFxS4\n94n5ykbVTg5G5TNrWuRw+jRO299hAH23MxRJHpouAFw9+NDruben3Ej91jJ0YBuq\nRp+gMQauNG6tcXfrgMDuzbNH3uyjU5DyA4DoSRiiGBWrHxfz5WLWvVm8DsI2jHPt\nvui/KqhNTic25ATjgic2aOrHWkGsLPEwG8dNnVkrv5f78ToBUBv6/OdxqKxx+1kH\nFsrtE399b3yp1W7JtAYgkE6UcRwZklM2hB9h00+Q5B/9lKFbOBg7/B/vmUMVY5r+\nICmOgKb5vbpy1Z23dQ3gOn4Z94Iy5AhxoiJeLIgqWnpQenDvfY6P4yVfQgqKpwID\nAQABo4GVMIGSMA4GA1UdDwEB/wQEAwIFoDATBgNVHSUEDDAKBggrBgEFBQcDATAM\nBgNVHRMBAf8EAjAAMB0GA1UdDgQWBBRqV7zk35aKppPaTM3D0WP6v7xQ5TAfBgNV\nHSMEGDAWgBQpjQO9iG541VyXmqTJCRqaoCX1wTAdBgNVHREEFjAUghIqLmFwcHMt\nY3JjLnRlc3RpbmcwDQYJKoZIhvcNAQELBQADggEBAIp8mGwNhI0ip5VYd/S1HtKR\n6yX44tVF+CD2A1idgP7Cn04rPAGK+fUCOHM0q1w7E8ZdgXLAfbS2Kg+0UqzPs58a\nRaR9BGDgtgEaYnGG2GZRqRWxpInV/coEJXPpMX4nNKLcVazROqvrFrqUqwUIT8A1\nGh9aSSi/a2uX7uDLKV7DANGMmcR3upVCXYJcLwWzAwX2Yvqpc3RGjZou2EalL6U2\nFhl3PhZqbAVD+B6eMA5Lwp+KjkNMMCMDCKPWxCrpZyfy1K9zHHcJqZAvUXIenjzZ\njrLqDcmcPLyIMAa69QpaRm0Wf8v/P8+GATOU5yyE7g6dGakFoTBRrkuatdgx/+w=\n-----END CERTIFICATE-----\n-----BEGIN CERTIFICATE-----\nMIIDDDCCAfSgAwIBAgIBATANBgkqhkiG9w0BAQsFADAmMSQwIgYDVQQDDBtpbmdy\nZXNzLW9wZXJhdG9yQDE2Nzc1Nzc4MjIwHhcNMjMwMjI4MDk1MDIxWhcNMjUwMjI3\nMDk1MDIyWjAmMSQwIgYDVQQDDBtpbmdyZXNzLW9wZXJhdG9yQDE2Nzc1Nzc4MjIw\nggEiMA0GCSqGSIb3DQEBAQUAA4IBDwAwggEKAoIBAQDlQAZcuuvazPHy+B3JzKgP\nI9iwiv/TQ6/UL5ZH0x7z0lsW9VTxdeVXFFg59mdKGRcoSsMFJWOYY178XJ+7Wk51\n9ly1ohb8qX5vjR5h16VIxIzOhzq4GYbBiXvzqPboh80gr8NTTSrMRufDcZ02N6zW\n0gxHsxPc+ofWmnaEwGQTHAGzuldj0GgEUb/vWgPTiPAiZLmBOBqwFwizZg0zi4Zd\nm1WXETdGuOfTYwvOgmL4cN22qYYeOfGabAwlTCfYAC6TBLU4+d0JaVAiNxA1bt4W\nK7XGfZSyhFsBIyee3OndXQZ4FK/FWIo/CzDEfKRRSFuPo+oaV0g6z9P2zyQq/mbH\nAgMBAAGjRTBDMA4GA1UdDwEB/wQEAwICpDASBgNVHRMBAf8ECDAGAQH/AgEAMB0G\nA1UdDgQWBBQpjQO9iG541VyXmqTJCRqaoCX1wTANBgkqhkiG9w0BAQsFAAOCAQEA\nT9C2t3uXZaku6aPP6XrbW0rI5HJLYJ1yxZeEJllCss+rbRQs4RSLtI3DJxJQuacX\nhnxqw2OIR203emtg824Yd24g0B3gFjf28THuy1c9kwCIILVEuMQxwehudWUQ1qrj\nQfMhnr8CUUNyMQDX9GpSftXQeavnSAlJkrXW1oTN54Wvcx48LqDUHAJC79KGLRm4\nIOQx4zBEwL52zOchI5JZquWAaQ4uE1mX/nbXiM6mrgmN78rlWdE7ByfVcVgYBlpE\nen6WGUEC9/CEuft+cG8HGpb0shkq+y9BSkAf/++M7cOxTpsOKDVLcc0j8mEsTTOi\n5k/01d4CRhCbLXttFGVbww==\n-----END CERTIFICATE-----\n"
      },
      "immutable": null,
      "kind": null,
      "metadata": {
        "annotations": {
          "kubernetes.io/description": "Contains a CA bundle that can be used to verify the kube-apiserver when using internal endpoints such as the internal service IP or kubernetes.default.svc. No other usage is guaranteed across distributions of Kubernetes clusters."
        },
        "creation_timestamp": "2023-09-07T09:53:35+00:00",
        "deletion_grace_period_seconds": null,
        "deletion_timestamp": null,
        "finalizers": null,
        "generate_name": null,
        "generation": null,
        "labels": null,
        "managed_fields": [
          {
            "api_version": "v1",
            "fields_type": "FieldsV1",
            "fields_v1": {
              "f:data": {
                ".": {},
                "f:ca.crt": {}
              },
              "f:metadata": {
                "f:annotations": {
                  ".": {},
                  "f:kubernetes.io/description": {}
                }
              }
            },
            "manager": "kube-controller-manager",
            "operation": "Update",
            "subresource": null,
            "time": "2023-09-07T09:53:35+00:00"
          }
        ],
        "name": "kube-root-ca.crt",
        "namespace": "demo",
        "owner_references": null,
        "resource_version": "76609",
        "self_link": null,
        "uid": "0c3a9a0d-08b3-4fe4-9223-e050f4c9cf8c"
      }
    },
    {
      "api_version": null,
      "binary_data": null,
      "data": {
        "METADATA_GRPC_SERVICE_HOST": "metadata-grpc-service.kubeflow",
        "METADATA_GRPC_SERVICE_PORT": "8080"
      },
      "immutable": null,
      "kind": null,
      "metadata": {
        "annotations": {
          "metacontroller.k8s.io/last-applied-configuration": "{\"apiVersion\":\"v1\",\"data\":{\"METADATA_GRPC_SERVICE_HOST\":\"metadata-grpc-service.kubeflow\",\"METADATA_GRPC_SERVICE_PORT\":\"8080\"},\"kind\":\"ConfigMap\",\"metadata\":{\"labels\":{\"controller-uid\":\"268bbd97-c4cc-4ca9-90a2-7c1ca7af487c\"},\"name\":\"metadata-grpc-configmap\",\"namespace\":\"demo\"}}"
        },
        "creation_timestamp": "2023-09-07T09:53:35+00:00",
        "deletion_grace_period_seconds": null,
        "deletion_timestamp": null,
        "finalizers": null,
        "generate_name": null,
        "generation": null,
        "labels": {
          "controller-uid": "268bbd97-c4cc-4ca9-90a2-7c1ca7af487c"
        },
        "managed_fields": [
          {
            "api_version": "v1",
            "fields_type": "FieldsV1",
            "fields_v1": {
              "f:data": {
                ".": {},
                "f:METADATA_GRPC_SERVICE_HOST": {},
                "f:METADATA_GRPC_SERVICE_PORT": {}
              },
              "f:metadata": {
                "f:annotations": {
                  ".": {},
                  "f:metacontroller.k8s.io/last-applied-configuration": {}
                },
                "f:labels": {
                  ".": {},
                  "f:controller-uid": {}
                },
                "f:ownerReferences": {
                  ".": {},
                  "k:{\"uid\":\"268bbd97-c4cc-4ca9-90a2-7c1ca7af487c\"}": {}
                }
              }
            },
            "manager": "metacontroller",
            "operation": "Update",
            "subresource": null,
            "time": "2023-09-07T09:53:35+00:00"
          }
        ],
        "name": "metadata-grpc-configmap",
        "namespace": "demo",
        "owner_references": [
          {
            "api_version": "v1",
            "block_owner_deletion": true,
            "controller": true,
            "kind": "Namespace",
            "name": "demo",
            "uid": "268bbd97-c4cc-4ca9-90a2-7c1ca7af487c"
          }
        ],
        "resource_version": "76642",
        "self_link": null,
        "uid": "b5efb800-00e7-4094-b9f9-4739dae67e9b"
      }
    },
    {
      "api_version": null,
      "binary_data": null,
      "data": {
        "service-ca.crt": "-----BEGIN CERTIFICATE-----\nMIIDUTCCAjmgAwIBAgIILVdDna3z77swDQYJKoZIhvcNAQELBQAwNjE0MDIGA1UE\nAwwrb3BlbnNoaWZ0LXNlcnZpY2Utc2VydmluZy1zaWduZXJAMTY3NzU3Nzc0ODAe\nFw0yMzAyMjgwOTQ5MDdaFw0yNTA0MjgwOTQ5MDhaMDYxNDAyBgNVBAMMK29wZW5z\naGlmdC1zZXJ2aWNlLXNlcnZpbmctc2lnbmVyQDE2Nzc1Nzc3NDgwggEiMA0GCSqG\nSIb3DQEBAQUAA4IBDwAwggEKAoIBAQC8B1lb6PAExmIvog7P242YqPwyYG2IZW2b\noJhxepuTIa4T4yW4trZSLwAMq4gOszDde29ra9xLIYVjqASNMzra7lgwshGkvRlJ\n8CPfwqq2IOUIkqtsPl5vQ5MdPX+sadxz9lP+vj+PY1bgQE6eJdub/oWSFRvPGyq1\nqdefN18jOhpC9jjMbREs/UfyYORVc8yHXIT2Yq1/laYtVyiEtkma8rGH1ZiZyM8J\nO4d5EfSKlo/hOVjq1Wu1wZSB8ITCDULsOpuUthIiAXfBHWgAExHeFyrdS3xD1GTF\nJpEwoHyzbQOdntQvTaNBRdwD6xtRuYROyiD3hOwTfMwtLp9L33D/AgMBAAGjYzBh\nMA4GA1UdDwEB/wQEAwICpDAPBgNVHRMBAf8EBTADAQH/MB0GA1UdDgQWBBSrFmqC\nFaSrQuo32AYqk+TZZYilYjAfBgNVHSMEGDAWgBSrFmqCFaSrQuo32AYqk+TZZYil\nYjANBgkqhkiG9w0BAQsFAAOCAQEAaDNheIEqeORflqVfycJoiap3Ywrp7evxo3M9\nza74K8G1WjROdyGO2BrejaUEKUDP7h3OTT6oefX9mnEaSBV2IhlJewYoqkNxgrtG\n4My1K4JuEacjfwFBkS4fIz2OYKFTJ4MxFBzo6OxD3FiOYzJBw+XqgeBY+npaIyQi\nw1FBI4ANYbrA7rOwTnJuofRHBGbTAothJlvyOCgmdhd/Nk/aHv7DU/i0Q0rebGbF\nZ3T4Bz83c7lSinX3Rusb0ICp2T/DfrKfqcolzBlMRHu2Fs2sVN7OrcRPaLTWteHH\nA+6KdmmR8M65kLOmQvG8+6gtEfq8DkxreC02RpEzOPq5/CWw+w==\n-----END CERTIFICATE-----\n"
      },
      "immutable": null,
      "kind": null,
      "metadata": {
        "annotations": {
          "service.beta.openshift.io/inject-cabundle": "true"
        },
        "creation_timestamp": "2023-09-07T09:53:35+00:00",
        "deletion_grace_period_seconds": null,
        "deletion_timestamp": null,
        "finalizers": null,
        "generate_name": null,
        "generation": null,
        "labels": null,
        "managed_fields": [
          {
            "api_version": "v1",
            "fields_type": "FieldsV1",
            "fields_v1": {
              "f:data": {},
              "f:metadata": {
                "f:annotations": {
                  ".": {},
                  "f:service.beta.openshift.io/inject-cabundle": {}
                }
              }
            },
            "manager": "kube-controller-manager",
            "operation": "Update",
            "subresource": null,
            "time": "2023-09-07T09:53:35+00:00"
          },
          {
            "api_version": "v1",
            "fields_type": "FieldsV1",
            "fields_v1": {
              "f:data": {
                "f:service-ca.crt": {}
              }
            },
            "manager": "service-ca-operator",
            "operation": "Update",
            "subresource": null,
            "time": "2023-09-07T09:53:35+00:00"
          }
        ],
        "name": "openshift-service-ca.crt",
        "namespace": "demo",
        "owner_references": null,
        "resource_version": "76615",
        "self_link": null,
        "uid": "2a47a91a-f4f4-4ed6-a2a1-991ca62369db"
      }
    }
  ],
  "kind": "ConfigMapList",
  "metadata": {
    "_continue": null,
    "remaining_item_count": null,
    "resource_version": "999028",
    "self_link": null
  }
}"""
    yield json.loads(j)


def test_get_valid_client_by_env_vars_should_return_concret_client(
        monkeypatch, intg_host1, intg_ns1, intg_product_name1):

    # Arrange
    monkeypatch.setenv("DOC_API_HOST", intg_host1)
    monkeypatch.setenv("DOC_API_NAMESPACE", intg_ns1)
    monkeypatch.setenv("DOC_API_PRODUCT_NAME", intg_product_name1)
    client = create_client({
        "host": os.getenv("DOC_API_HOST"),
        "product_name": os.getenv("DOC_API_PRODUCT_NAME"),
        "namespace": get_selected_namespace_or_default()
    })

    # Act
    client.ensure_options()

    # Assert
    assert isinstance(client, DocApiClient)


def test_valid_client_get_healthz_should_return_successfully(
        valid_ds_doc_client: DocApiClient, monkeypatch):
    # Arrange

    # call the actual dev API

    # Act
    ok = valid_ds_doc_client.get_healthz()

    # Assert
    assert ok is True


def test_valid_client_get_list_of_doc_should_return_successfully(
        valid_ds_doc_client: DocApiClient, monkeypatch):
    # Arrange

    # Action
    docs = valid_ds_doc_client.list(
        labelSelector="unknown-label=unknown_value")

    # Assert
    assert len(docs) == 0


def test_valid_client_get_one_doc_from_list_should_return_successfully(
        valid_ds_doc_client: DataStudioDocClient, monkeypatch):
    # Arrange
    # get the list first

    docs = valid_ds_doc_client.list()
    if (len(docs) == 0):
        pytest.skip('not user docs found. skipped')
    # get the first doc
    first = docs[0]

    # Act
    # Assert
    assert isinstance(first, Doc)
    assert isinstance(first, DataStudioUserDoc)
    content: DocContent = first.content
    assert content is not None
    assert content.config_map.id is not None
    assert content.pod_default is not None


def test_valid_client_get_one_doc_details_from_list_should_return_successfully(
        valid_ds_doc_client: DataStudioDocClient, monkeypatch):
    # Arrange
    # get the list first

    docs = valid_ds_doc_client.list()
    if len(docs) == 0:
        pytest.skip('not user docs found. skipped')
    # get the first doc
    first = docs[0]

    # Act

    details = valid_ds_doc_client.get_doc(first.content.pod_default.id)
    # Assert
    assert isinstance(details, Doc)
    assert isinstance(details, DataStudioUserDoc)
    content: DocContent = details.content
    assert content is not None
    assert content.config_map.id is not None
    assert content.pod_default is not None
    # assert the byte data of config_map(file content)
    assert content.config_map.file is not None


def test_valid_client_create_doc_from_local_text_file_and_delete_should_return_successfully(
        valid_ds_doc_client: DataStudioDocClient, monkeypatch, intg_host1,
        intg_ns1, intg_product_name1):
    # Arrange
    # create a DataStudioUserDoc for testing, using DataStudioUserDoc.from_dict()
    temp_file_name = DocFileNameBuilder().build(intg_product_name1, intg_ns1,
                                                "py")
    labels = {}
    doc = DataStudioUserDoc.from_dict({
        'namespace':
        intg_ns1,
        'product_name':
        intg_product_name1,
        'file_name':
        temp_file_name,
        'file':
        b'helloworld',
        'description':
        'test doc',
        'labels':
        labels,
        'mountPath':
        "/home/jovyan/automlab/" + temp_file_name,
    })

    # call client  to create a doc from the DataStudioUserDoc object.
    resp = valid_ds_doc_client.create(doc)

    # Assert
    assert resp is not None
    assert resp.id is not None
    assert resp.description == doc.description
    assert resp.id == doc.id
    assert resp.content.config_map.file_name == doc.content.config_map.file_name

    # call client to delete the doc that just created
    resp3 = valid_ds_doc_client.delete(doc)

    assert resp3 is True, 'should delete successfully'

    # call client to get the doc that just deleted, should return None

    resp4 = valid_ds_doc_client.get_doc(doc.id)

    assert resp4 is None, "should return none(not found)"


def test_when_user_not_create_any_doc_client_get_list_should_return_empty_list(
        valid_ds_doc_client, monkeypatch,
        json_pod_defaults_without_user_doc_yet,
        json_config_map_without_user_doc_yet):
    # pytest.fail('not implemented %s', json.dumps(config_map_without_user_doc_yet)[:20] + '...' )
    # Arrange
    from api.datastudio import pod_default_list_has_user_docs

    # Act
    result = pod_default_list_has_user_docs(
        json_pod_defaults_without_user_doc_yet)

    # Assert
    assert result is False


def test_when_user_has_created_doc_and_label_then_client_list_by_label_should_return_non_empty_list(
        monkeypatch, intg_host1, intg_ns1, intg_product_name1,
        valid_ds_doc_client):
    # Arrange
    # create a DataStudioUserDoc for testing, using DataStudioUserDoc.from_dict()
    temp_file_name = DocFileNameBuilder().build(intg_product_name1, intg_ns1,
                                                "py")

    labels = {"lab-prod-name": "AutoMLab", "version": "0.9"}

    doc = DataStudioUserDoc.from_dict({
        'namespace':
        intg_ns1,
        'product_name':
        intg_product_name1,
        'file_name':
        temp_file_name,
        'file':
        b'AML fake doc content',
        'description':
        'AML test doc',
        'labels':
        labels,
        'mountPath':
        "/home/jovyan/automlab/" + temp_file_name,
    })

    # call client  to create a doc from the DataStudioUserDoc object.
    resp = valid_ds_doc_client.create(doc)
    assert resp.id is not None

    # list by the label we just specified
    docs = valid_ds_doc_client.list(labelSelector="lab-prod-name=AutoMLab")
    num_docs = len(docs)

    # Assert
    assert resp is not None
    assert resp.description == doc.description
    assert resp.id == doc.id
    assert resp.content.config_map.file_name == doc.content.config_map.file_name

    # call client to delete the doc that just created
    resp3 = valid_ds_doc_client.delete(doc)

    assert resp3 is True, 'should delete successfully'

    # call client to get the doc that just deleted, should return None

    resp4 = valid_ds_doc_client.get_doc(doc.id)

    assert resp4 is None, "should return none(not found)"

    # finally we assert the numbers
    assert num_docs > 0, "the client should have had returned non empty list"


def test_when_user_not_create_any_doc_client_get_list_should_return_empty_list2(
        valid_ds_doc_client, monkeypatch,
        json_pod_defaults_without_user_doc_yet,
        json_config_map_without_user_doc_yet):
    # pytest.fail('not implemented %s', json.dumps(config_map_without_user_doc_yet)[:20] + '...' )
    # Arrange
    from api.datastudio import config_map_list_has_user_doc

    # Act
    result = config_map_list_has_user_doc(json_config_map_without_user_doc_yet)

    # Assert
    # assert result is False
    pytest.skip('not implemented')
