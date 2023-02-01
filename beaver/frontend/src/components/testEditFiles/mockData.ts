import clusterConfig from './cluster-config.yaml?raw'

// app beaver-role
import beaverRole from './beaver-role/base/beaver-role.yaml?raw'
import beaverRolebinding from './beaver-role/base/beaver-rolebinding.yaml?raw'
import beaverKustomization from './beaver-role/base/kustomization.yaml?raw'
import beaverOverlaysKustomization from './beaver-role/overlays/kustomization.yaml?raw'

// app grafana
import grafanaDeployment from './grafana/base/grafana-deployment.yaml?raw'
import grafanaProvisionDashboardConfigmap from './grafana/base/grafana-provision-dashboard-configmap.yaml?raw'
import grafanaRoute from './grafana/base/grafana-route.yaml?raw'
import grafanaService from './grafana/base/grafana-service.yaml?raw'
import grafanaKustomization from './grafana/base/kustomization.yaml?raw'
import grafanaOverlaysKustomization from './grafana/overlays/kustomization.yaml?raw'

// app hadoop
import hadoopRoute from './hadoop/base/hadoop-route.yaml?raw'
import hadoopUiSvc from './hadoop/base/hadoop-ui-svc.yaml?raw'
import hdfsDnStatefulset from './hadoop/base/hdfs-dn-statefulset.yaml?raw'
import hdfsDnSvc from './hadoop/base/hdfs-dn-svc.yaml?raw'
import hdfsNnStatefulset from './hadoop/base/hdfs-nn-statefulset.yaml?raw'
import hdfsNnSvc from './hadoop/base/hdfs-nn-svc.yaml?raw'
import hiveMetastoreStatefulset from './hadoop/base/hive-metastore-statefulset.yaml?raw'
import hiveMetastoreSvc from './hadoop/base/hive-metastore-svc.yaml?raw'
import hiveRoute from './hadoop/base/hive-route.yaml?raw'
import hiveServerDeployment from './hadoop/base/hive-server-deployment.yaml?raw'
import hiveServerUiSvc from './hadoop/base/hive-server-ui-svc.yaml?raw'
import sparkRoute from './hadoop/base/spark-route.yaml?raw'
import sparkStatefulset from './hadoop/base/spark-statefulset.yaml?raw'
import sparkSvc from './hadoop/base/spark-svc.yaml?raw'
import sparkUiSvc from './hadoop/base/spark-ui-svc.yaml?raw'
import yarnNmStatefulset from './hadoop/base/yarn-nm-statefulset.yaml?raw'
import yarnNmSvc from './hadoop/base/yarn-nm-svc.yaml?raw'
import yarnNmUiSvc from './hadoop/base/yarn-nm-ui-svc.yaml?raw'
import yarnRmStatefulset from './hadoop/base/yarn-rm-statefulset.yaml?raw'
import yarnRmSvc from './hadoop/base/yarn-rm-svc.yaml?raw'
import yarnRmUiSvc from './hadoop/base/yarn-rm-ui-svc.yaml?raw'
import yarnRoute from './hadoop/base/yarn-route.yaml?raw'
import hadoopKustomization from './hadoop/base/kustomization.yaml?raw'
import hadoopOverlaysKustomization from './hadoop/overlays/kustomization.yaml?raw'

// app prometheus
import alertmanagerDeployment from './prometheus/base/alertmanager-deployment.yaml?raw'
import alertmanagerRoute from './prometheus/base/alertmanager-route.yaml?raw'
import alertmanagerService from './prometheus/base/alertmanager-service.yaml?raw'
import graphiteExporterDeployment from './prometheus/base/graphite-exporter-deployment.yaml?raw'
import graphiteExporterService from './prometheus/base/graphite-exporter-service.yaml?raw'
import kubeStateMetricsDeployment from './prometheus/base/kube-state-metrics-deployment.yaml?raw'
import kubeStateMetricsService from './prometheus/base/kube-state-metrics-service.yaml?raw'
import prometheusDeployment from './prometheus/base/prometheus-deployment.yaml?raw'
import prometheusRoute from './prometheus/base/prometheus-route.yaml?raw'
import prometheusService from './prometheus/base/prometheus-service.yaml?raw'
import prometheusKustomization from './prometheus/base/kustomization.yaml?raw'
import prometheusOverlaysKustomization from './prometheus/overlays/kustomization.yaml?raw'

// services
import servicesKustomization from './services/kustomization.yaml?raw'

// services grafana
import grafanaDatasource from './services/grafana/datasource.yaml?raw'
import sparkContainerMemoryUsage from './services/grafana/spark-container-memory-usage.json'

// services hadoop
import coreSite from './services/hadoop/core-site.xml?raw'
import hdfsSite from './services/hadoop/hdfs-site.xml?raw'
import mapredSite from './services/hadoop/mapred-site.xml?raw'
import yarnSite from './services/hadoop/yarn-site.xml?raw'

// services hive
import hiveEnv from './services/hive/hive-env.sh?raw'
import hiveSite from './services/hive/hive-site.xml?raw'

// services prometheus
import alertmangerConfig from './services/prometheus/alertmanager/config.yaml?raw'
import prometheusRules from './services/prometheus/prometheus/prometheus.rules?raw'
import servicesPrometheus from './services/prometheus/prometheus/prometheus.yaml?raw'
import sparkMetrics from './services/prometheus/prometheus/prometheus.yaml?raw'
import sparkDefaults from './services/prometheus/prometheus/prometheus.yaml?raw'

// const mockData = {
//   "cluster-config.yaml": clusterConfig,
//   "apps": {
//     "beaver-role": {
//       "base": {
//         "beaver-role.yaml": beaverRole,
//         "beaver-rolebinding.yaml": beaverRolebinding,
//         "kustomization.yaml": beaverKustomization
//       },
//       "overlays": {
//         "kustomization.yaml": beaverOverlaysKustomization
//       }
//     },
//     "grafana": {
//       "base": {
//         "grafana-deployment.yaml": grafanaDeployment,
//         "grafana-provision-dashboard-configmap.yaml": grafanaProvisionDashboardConfigmap,
//         "grafana-route.yaml": grafanaRoute,
//         "grafana-service.yaml": grafanaService,
//         "kustomization.yaml": grafanaKustomization
//       },
//       "overlays": {
//         "kustomization.yaml": grafanaOverlaysKustomization
//       }
//     },
//     "hadoop": {
//       "base": {
//         "hadoop-route.yaml": hadoopRoute,
//         "hadoop-ui-svc.yaml": hadoopUiSvc,
//         "hdfs-dn-statefulset.yaml": hdfsDnStatefulset,
//         "hdfs-dn-svc.yaml": hdfsDnSvc,
//         "hdfs-nn-statefulset.yaml": hdfsNnStatefulset,
//         "hdfs-nn-svc.yaml": hdfsNnSvc,
//         "hive-metastore-statefulset.yaml": hiveMetastoreStatefulset,
//         "hive-metastore-svc.yaml": hiveMetastoreSvc,
//         "hive-route.yaml": hiveRoute,
//         "hive-server-deployment.yaml": hiveServerDeployment,
//         "hive-server-ui-svc.yaml": hiveServerUiSvc,
//         "spark-route.yaml": sparkRoute,
//         "spark-statefulset.yaml": sparkStatefulset,
//         "spark-svc.yaml": sparkSvc,
//         "spark-ui-svc.yaml": sparkUiSvc,
//         "yarn-nm-statefulset.yaml": yarnNmStatefulset,
//         "yarn-nm-svc.yaml": yarnNmSvc,
//         "yarn-nm-ui-svc.yaml": yarnNmUiSvc,
//         "yarn-rm-statefulset.yaml": yarnRmStatefulset,
//         "yarn-rm-svc.yaml": yarnRmSvc,
//         "yarn-rm-ui-svc.yaml": yarnRmUiSvc,
//         "yarn-route.yaml": yarnRoute,
//         "kustomization.yaml": hadoopKustomization
//       },
//       "overlays": {
//         "kustomization.yaml": hadoopOverlaysKustomization
//       }
//     },
//     "prometheus": {
//       "base": {
//         "alertmanager-deployment.yaml": alertmanagerDeployment,
//         "alertmanager-route.yaml": alertmanagerRoute,
//         "alertmanager-service.yaml": alertmanagerService,
//         "graphite-exporter-deployment.yaml": graphiteExporterDeployment,
//         "graphite-exporter-service.yaml": graphiteExporterService,
//         "kube-state-metrics-deployment.yaml": kubeStateMetricsDeployment,
//         "kube-state-metrics-service.yaml": kubeStateMetricsService,
//         "prometheus-deployment.yaml": prometheusDeployment,
//         "prometheus-route.yaml": prometheusRoute,
//         "prometheus-service.yaml": prometheusService,
//         "kustomization.yaml": prometheusKustomization
//       },
//       "overlays": {
//         "kustomization.yaml": prometheusOverlaysKustomization
//       }
//     },
//   },
//   "services": {
//     "kustomization.yaml": servicesKustomization, 
//     "grafana": {
//       "datasource.yaml": grafanaDatasource,
//       "spark-container-memory-usage.json": sparkContainerMemoryUsage
//     },
//     "hadoop": {
//       "core-site.xml": coreSite,
//       "hdfs-site.xml": hdfsSite,
//       "mapred-site.xml": mapredSite,
//       "yarn-site.xml": yarnSite
//     },
//     "hive": {
//       "hive-env.sh": hiveEnv,
//       "hive-site.xml": hiveSite
//     },
//     "prometheus": {
//       "alertmanager": {
//         "config.yaml": alertmangerConfig
//       },
//       "prometheus": {
//         "prometheus.rules": prometheusRules,
//         "prometheus.yaml": servicesPrometheus
//       },
//       "spark": {
//         "metrics.properties": sparkMetrics,
//         "spark-defaults.properties": sparkDefaults
//       }
//     }
//   }
// }

const mockEditorData = [
  {
    title: "cluster-config.yaml",
    key: "cluster-cconfig.yaml",
    content: clusterConfig,
  },
  {
    title: "apps",
    key: "apps",
    children: [
      {
        title: "beaver-role",
        key: "beaver-role",
        children: [
          {
            title: "base",
            key: "beaver-base",
            children: [
              {
                title: "beaver-role.yaml",
                key: "beaver-base-role.yaml",
                content: beaverRole
              },
              {
                title: "beaver-rolebinding.yaml",
                key: "beaver-base-rolebinding.yaml",
                content: beaverRolebinding
              },
              {
                title: "kustomization.yaml",
                key: "beaver-base-kustomization.yaml",
                content: beaverKustomization
              }
            ]
          },
          {
            title: "overlays",
            key: "beaver-overlays",
            children: [
              {
                title: "kustomization.yaml",
                key: "beaver-overlays-kustomization.yaml",
                content: beaverOverlaysKustomization
              }
            ]
          }
        ]
      },
      {
        title: "grafana",
        key: "beaver-grafana",
        children: [
          {
            title: "base",
            key: "beaver-grafana-base",
            children: [
              {
                title: "grafana-deployment.yaml",
                key: "beaver-grafana-deployment.yaml",
                content: grafanaDeployment
              },
              {
                title: "grafana-provision-dashboard-configmap.yaml",
                key: "beaver-grafana-provision-dashboard-configmap.yaml",
                content: grafanaProvisionDashboardConfigmap
              },
              {
                title: "grafana-route.yaml",
                key: "beaver-grafana-route.yaml",
                content: grafanaRoute
              },
              {
                title: "grafana-service.yaml",
                key: "beaver-grafana-service.yaml",
                content: grafanaService
              },
              {
                title: "kustomization.yaml",
                key: "beaver-grafana-kustomization.yaml",
                content: grafanaKustomization
              }
            ]
          },
          {
            title: "overlays",
            key: "beaver-grafana-overlays",
            children: [
              {
                title: "kustomization.yaml",
                key: "beaver-grafana-overlays-kustomization.yaml",
                content: grafanaOverlaysKustomization
              }
            ]
          }
        ]
      },
      {
        title: "hadoop",
        key: "beaver-hadoop",
        children: [
          {
            title: "base",
            key: "beaver-hadoop-base",
            children: [
              {
                title: "hadoop-route.yaml",
                key: "beaver-hadoop-route.yaml",
                content: hadoopRoute
              },
              {
                title: "hadoop-ui-svc.yaml",
                key: "beaver-hadoop-ui-svc.yaml",
                content: hadoopUiSvc
              },
              {
                title: "hdfs-dn-statefulset.yaml",
                key: "beaver-hadoop-hdfs-dn-statefulset.yaml",
                content: hdfsDnStatefulset
              },
              {
                title: "hdfs-dn-svc.yaml",
                key: "beaver-hadoop-hdfs-dn-svc.yaml",
                content: hdfsDnSvc
              },
              {
                title: "hdfs-nn-statefulset.yaml",
                key: "beaver-hadoop-hdfs-nn-statefulset.yaml",
                content: hdfsNnStatefulset
              },
              {
                title: "hdfs-nn-svc.yaml",
                key: "beaver-hadoop-hdfs-nn-svc.yaml",
                content: hdfsNnSvc
              },
              {
                title: "hive-metastore-statefulset.yaml",
                key: "beaver-hadoop-hive-metastore-statefulset.yaml",
                content: hiveMetastoreStatefulset
              },
              {
                title: "hive-metastore-svc.yaml",
                key: "beaver-hadoop-hive-metastore-svc.yaml",
                content: hiveMetastoreSvc
              },
              {
                title: "hive-route.yaml",
                key: "beaver-hadoop-hive-route.yaml",
                content: hiveRoute
              },
              {
                title: "hive-server-deployment.yaml",
                key: "beaver-hadoop-hive-server-deployment.yaml",
                content: hiveServerDeployment
              },
              {
                title: "hive-server-ui-svc.yaml",
                key: "beaver-hadoop-hive-server-ui-svc.yaml",
                content: hiveServerUiSvc
              },
              {
                title: "spark-route.yaml",
                key: "beaver-hadoop-spark-route.yaml",
                content: sparkRoute
              },
              {
                title: "spark-statefulset.yaml",
                key: "beaver-hadoop-spark-statefulset.yaml",
                content: sparkStatefulset
              },
              {
                title: "spark-svc.yaml",
                key: "beaver-hadoop-spark-svc.yaml",
                content: sparkSvc
              },
              {
                title: "spark-ui-svc.yaml",
                key: "beaver-hadoop-spark-ui-svc.yaml",
                content: sparkUiSvc
              },
              {
                title: "yarn-nm-statefulset.yaml",
                key: "beaver-hadoop-yarn-nm-statefulset.yaml",
                content: yarnNmStatefulset
              },
              {
                title: "yarn-nm-svc.yaml",
                key: "beaver-hadoop-yarn-nm-svc.yaml",
                content: yarnNmSvc
              },
              {
                title: "yarn-nm-ui-svc.yaml",
                key: "beaver-hadoop-yarn-nm-ui-svc.yaml",
                content: yarnNmUiSvc
              },
              {
                title: "yarn-rm-statefulset.yaml",
                key: "beaver-hadoop-yarn-rm-statefulset.yaml",
                content: yarnRmStatefulset
              },
              {
                title: "yarn-rm-svc.yaml",
                key: "beaver-hadoop-yarn-rm-svc.yaml",
                content: yarnRmSvc
              },
              {
                title: "yarn-rm-ui-svc.yaml",
                key: "beaver-hadoop-yarn-rm-ui-svc.yaml",
                content: yarnRmUiSvc
              },
              {
                title: "yarn-route.yaml",
                key: "beaver-hadoop-yarn-route.yaml",
                content: yarnRoute
              },
              {
                title: "kustomization.yaml",
                key: "beaver-hadoop-kustomization.yaml",
                content: hadoopKustomization
              }
            ]
          },
          {
            title: "overlays",
            key: "beaver-hadoop-overlays",
            children: [
              {
                title: "kustomization.yaml",
                key: "beaver-hadoop-overlays-kustomization.yaml",
                content: hadoopOverlaysKustomization
              }
            ]
          }
        ]
      },
      {
        title: "prometheus",
        key: "beaver-prometheus",
        children: [
          {
            title: "base",
            key: "beaver-prometheus-base",
            children: [
              {
                title: "alertmanager-deployment.yaml",
                key: "beaver-prometheus-alertmanager-deployment.yaml",
                content: alertmanagerDeployment
              },
              {
                title: "alertmanager-route.yaml",
                key: "beaver-prometheus-alertmanager-route.yaml",
                content: alertmanagerRoute
              },
              {
                title: "alertmanager-service.yaml",
                key: "beaver-prometheus-alertmanager-service.yaml",
                content: alertmanagerService
              },
              {
                title: "graphite-exporter-deployment.yaml",
                key: "beaver-prometheus-graphite-exporter-deployment.yaml",
                content: graphiteExporterDeployment
              },
              {
                title: "graphite-exporter-service.yaml",
                key: "beaver-prometheus-graphite-exporter-service.yaml",
                content: graphiteExporterService
              },
              {
                title: "kube-state-metrics-deployment.yaml",
                key: "beaver-prometheus-kube-state-metrics-deployment.yaml",
                content: kubeStateMetricsDeployment
              },
              {
                title: "kube-state-metrics-service.yaml",
                key: "beaver-prometheus-kube-state-metrics-service.yaml",
                content: kubeStateMetricsService
              },
              {
                title: "prometheus-deployment.yaml",
                key: "beaver-prometheus-deployment.yaml",
                content: prometheusDeployment
              },
              {
                title: "prometheus-route.yaml",
                key: "beaver-prometheus-prometheus-route.yaml",
                content: prometheusRoute
              },
              {
                title: "prometheus-service.yaml",
                key: "beaver-prometheus-prometheus-service.yaml",
                content: prometheusService
              },
              {
                title: "kustomization.yaml",
                key: "beaver-prometheus-kustomization.yaml",
                content: prometheusKustomization
              }
            ]
          },
          {
            title: "overlays",
            key: "beaver-prometheus-overlays",
            children: [
              {
                title: "kustomization.yaml",
                key: "beaver-prometheus-overlays-kustomization.yaml",
                content: prometheusOverlaysKustomization
              }
            ]
          }
        ]
      }
    ]
  },
  {
    title: "services",
    key: "services",
    children: [
      {
        title: "kustomization.yaml",
        key: "services-kustomization.yaml",
        content: servicesKustomization
      },
      {
        title: "grafana",
        key: "services-grafana",
        children: [
          {
            title: "datasource.yaml",
            key: "services-grafana-datasource.yaml",
            content: grafanaDatasource
          },
          // {
          //   title: "spark-container-memory-usage.json",
          //   key: "services-grafana-spark-container-memory-usage.json",
          //   content: sparkContainerMemoryUsage
          // }
        ]
      },
      {
        title: "hadoop",
        key: "services-hadoop",
        children: [
          {
            title: "core-site.xml",
            key: "services-hadoop-core-site.xml",
            content: coreSite
          },
          {
            title: "hdfs-site.xml",
            key: "services-hadoop-hdfs-site.xml",
            content: hdfsSite
          },
          {
            title: "mapred-site.xml",
            key: "services-hadoop-mapred-site.xml",
            content: mapredSite
          },
          {
            title: "yarn-site.xml",
            key: "services-hadoop-yarn-site.xml",
            content: yarnSite
          }
        ]
      },
      {
        title: "hive",
        key: "services-hive",
        children: [
          {
            title: "hive-env.sh",
            key: "services-hive-env.sh",
            contnet: hiveEnv
          },
          {
            title: "hive-site.xml",
            key: "services-hive-site.xml",
            content: hiveSite
          }
        ]
      },
      {
        title: "prometheus",
        key: "services-prometheus",
        children: [
          {
            title: "alertmanager",
            key: "services-alertmanager",
            children: [
              {
                title: "config.yaml",
                key: "services-alertmanager-config.yaml",
                content: alertmangerConfig
              }
            ]
          },
          {
            title: "prometheusSet",
            key: "services-prometheusSet",
            children: [
              {
                title: "prometheus.rules",
                key: "services-prometheusSet-rules.rules",
                content: prometheusRules
              },
              {
                title: "prometheus.yaml",
                key: "services-prometheusSet.yaml",
                content: servicesPrometheus
              },
              {
                title: "metrics.properties",
                key: "services-metrics.properties",
                content: sparkMetrics
              },
              {
                title: "spark-defaults.properties",
                key: "services-spark-defaults.properties",
                content: sparkDefaults
              }
            ]
          }
        ]
      }
    ]
  }
]

const mockOverviewData = {
  "main": {
    tag: "MAIN",
    title: "Main Cluster Config",
    contents: ["cluster-config.yaml"],
    children: [
      {
        tag: "RO",
        title: "Service Role",
        contents: [],
        children: [
          {
            tag: "app",
            title: "beaver-base",
            contents: [
              "beaver-role.yaml",
              "beaver-rolebinding.yaml",
              "kustomization.yaml"
            ]
          },
          {
            tag: "srv",
            title: "beaver-overlays",
            contents: ["kustomization.yaml"]
          }
        ]
      },
      {
        tag: "GR",
        title: "grafana Components",
        contents: [],
        children: [
          {
            tag: "app",
            title: "beaver-grafana",
            contents: [
              "grafana-deployment.yaml",
              "grafana-provision-dashboard-configmap.yaml",
              "grafana-route.yaml",
              "grafana-service.yaml",
              "kustomization.yaml"
            ]
          },
          {
            tag: "srv",
            title: "beaver-grafana-overlays",
            contents: ["kustomization.yaml"]
          }
        ]
      },
      {
        tag: "HA",
        title: "hadoop Components",
        contents: [],
        children: [
          {
            tag: "app",
            title: "beaver-hadoop",
            contents: [
              "hadoop-route.yaml",
              "hadoop-ui-svc.yaml",
              "hdfs-dn-statefulset.yaml",
              "hdfs-dn-svc.yaml",
              "hdfs-nn-statefulset.yaml",
              "hdfs-nn-svc.yaml",
              "hive-metastore-statefulset.yaml",
              "hive-metastore-svc.yaml",
              "hive-route.yaml",
              "hive-server-deployment.yaml",
              "hive-server-ui-svc.yaml",
              "spark-route.yaml",
              "spark-statefulset.yaml",
              "spark-svc.yaml",
              "spark-ui-svc.yaml",
              "yarn-nm-statefulset.yaml",
              "yarn-nm-svc.yaml",
              "yarn-nm-ui-svc.yaml",
              "yarn-rm-statefulset.yaml",
              "yarn-rm-svc.yaml",
              "yarn-rm-ui-svc.yaml",
              "yarn-route.yaml",
              "kustomization.yaml"
            ]
          },
          {
            tag: "srv",
            title: "beaver-hadoop-overlays",
            contents: ["kustomization.yaml"]
          }
        ]
      },
      {
        tag: "PR",
        title: "prometheus Components",
        contents: [],
        children: [
          {
            tag: "app",
            title: "beaver-prometheus-base",
            contents: [
              "alertmanager-deployment.yaml",
              "alertmanager-route.yaml",
              "alertmanager-service.yaml",
              "graphite-exporter-deployment.yaml",
              "graphite-exporter-service.yaml",
              "kube-state-metrics-deployment.yaml",
              "kube-state-metrics-service.yaml",
              "prometheus-deployment.yaml",
              "prometheus-route.yaml",
              "prometheus-service.yaml",
              "kustomization.yaml"
            ]
          },
          {
            tag: "srv",
            title: "beaver-prometheus-overlays",
            contents: ["kustomization.yaml"]
          }
        ]
      }
    ]
  }
}

const copyEditViewData = JSON.parse(JSON.stringify(mockEditorData))
const getEditViewData = (data: any) => {
  return data.map((item: any) => {
    if (!item.content) {
      item.selectable = false
    }

    if (item.content) {
      delete item.content
    }

    if (item.children && item.children.length !== 0) {
      getEditViewData(item.children)
    }

    return item
  })
}

const editViewData = getEditViewData(copyEditViewData)

export {
  editViewData,
  mockEditorData,
  mockOverviewData
}